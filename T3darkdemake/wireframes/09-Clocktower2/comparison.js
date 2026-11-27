(() => {
  "use strict";
  const comparison=window.MISSION_COMPARISON_DATA,loading=document.querySelector("#loading"),errorBox=document.querySelector("#error");
  const $=(selector,root=document)=>root.querySelector(selector);
  if(!comparison)return fail("Comparison geometry is missing. Rebuild to create mission-comparison.js.");
  const source=comparison.source,demake=comparison.demake,camera=MissionWireframe.createCamera(source.bounds);
  const slice={zMin:source.bounds[0][2],zMax:source.bounds[1][2]},entries={};
  try{entries.source=setupPane("source",source,demake);entries.demake=setupPane("demake",demake,source);}
  catch(error){return fail(error.message||String(error));}
  populateGlobal();bindGlobal();loading.hidden=true;

  function fail(message){loading.hidden=true;errorBox.textContent=message;errorBox.hidden=false;}
  function setupPane(name,data,otherData){
    const root=document.querySelector(`[data-pane="${name}"]`);
    const view={selected:0,isolate:false,showMesh:true,showStructural:!!(data.structuralPositions||[]).length,showCollision:false,showCells:true,showSurfaces:false,surfaceOpacity:.45,zMin:slice.zMin,zMax:slice.zMax};
    let lastProbe="";
    const renderer=new MissionWireframe.WireframeRenderer($("canvas",root),data,camera,view,{onFrame:(_camera,eye)=>{
      if(camera.firstPerson){
        const probe=eye.map(value=>value.toFixed(4)).join(",");
        if(probe!==lastProbe){lastProbe=probe;view.selected=MissionWireframe.containingCell(data,eye,view.selected);update();}
        $("#camera-readout").value=`position ${eye.map(MissionWireframe.format).join(" · ")} | source ${cellLabel(entries.source)} | demake ${cellLabel(entries.demake)}`;
      }else $("#camera-readout").value=`target ${camera.target.map(MissionWireframe.format).join(" · ")} | zoom ${MissionWireframe.format(camera.distance)}`;
    }});
    $("h2",root).textContent=data.meta.title;
    const structuralSummary=data.meta.structuralOverlayProvided
      ? " · "+data.meta.structuralPlacements.toLocaleString()+" structural mesh placements" : "";
    function updateSummary(){
      const collisionSummary=view.showCollision&&data.meta.collisionSummary
        ? " · Collision: "+data.meta.collisionSummary : "";
      $(".summary",root).textContent=data.meta.cells.toLocaleString()+" cells · "+
        data.meta.meshEdges.toLocaleString()+" rendered edges"+structuralSummary+collisionSummary;
    }
    updateSummary();
    $(".cell-number",root).max=data.cells.length;
    const structural=$(".show-structural",root),structuralRow=$(".structural-row",root);
    structural.checked=view.showStructural;structural.disabled=!view.showStructural;
    if(!view.showStructural){const label=$("span:last-child",structuralRow);if(label)label.textContent="Structural meshes (not supplied)";}
    if(data.meta.structuralOverlayProvided&&data.meta.structuralLabel)structuralRow.title=data.meta.structuralLabel;
    $(".mesh-label",root).title=name==="source"?"Retail level mesh":"Rendered terrain from the compiled NewDark mission";
    structural.addEventListener("change",event=>view.showStructural=event.target.checked);
    const collision=$(".show-collision",root),collisionRow=$(".collision-row",root);
    collision.checked=view.showCollision;collision.disabled=!data.meta.collisionOverlayProvided;
    {const label=$("span:last-child",collisionRow);if(label)label.textContent=data.meta.collisionOverlayProvided?"Collision":"Collision (not supplied)";}
    if(data.meta.collisionOverlayProvided&&data.meta.collisionLabel)collisionRow.title=data.meta.collisionLabel;
    collision.addEventListener("change",event=>{view.showCollision=event.target.checked;updateSummary();});
    $(".show-mesh",root).addEventListener("change",event=>view.showMesh=event.target.checked);
    $(".show-cells",root).addEventListener("change",event=>view.showCells=event.target.checked);
    $(".show-surfaces",root).addEventListener("change",event=>view.showSurfaces=event.target.checked);
    $(".surface-opacity",root).addEventListener("input",event=>{view.surfaceOpacity=Number(event.target.value);$(".compact-opacity output",root).value=`${Math.round(view.surfaceOpacity*100)}%`;});
    $(".isolate",root).addEventListener("change",event=>view.isolate=event.target.checked);
    $(".previous",root).addEventListener("click",()=>select(view.selected-1));$(".next",root).addEventListener("click",()=>select(view.selected+1));
    $(".cell-number",root).addEventListener("change",event=>select(Number(event.target.value)-1));
    $(".focus",root).addEventListener("click",()=>{const cell=data.cells[view.selected];if(cell)renderer.focusCell(cell);});
    $(".locate",root).addEventListener("click",locateOther);
    function select(index){if(!data.cells.length||!Number.isFinite(index))return;view.selected=((Math.round(index)%data.cells.length)+data.cells.length)%data.cells.length;update();}
    function update(){
      const cell=data.cells[view.selected];
      if(!cell){$(".cell-number",root).value="";$(".cell-id",root).textContent="outside";$(".faces",root).textContent="—";$(".portals",root).textContent="—";return;}
      $(".cell-number",root).value=view.selected+1;$(".cell-id",root).textContent=name==="source"?`leaf ${cell.leaf}`:`runtime ${cell.runtimeCell}`;
      $(".faces",root).textContent=cell.faces;$(".portals",root).textContent=cell.portals;
    }
    function locateOther(){
      const cell=data.cells[view.selected],point=cell&&cell.interiorPoint,status=$(".locate-status",root);
      if(!point){status.value="Selected cell has no interior probe.";return;}
      const index=MissionWireframe.containingCell(otherData,point),targetName=name==="source"?"demake":"source";
      if(index<0){status.value=`Probe ${point.map(MissionWireframe.format).join(", ")} is outside ${targetName} air.`;return;}
      entries[targetName].select(index);camera.target=[...point];
      if(camera.firstPerson)camera.position=[...point];
      status.value=`Located ${targetName} cell ${index+1} at ${point.map(MissionWireframe.format).join(", ")}.`;
    }
    update();return{root,data,view,renderer,select,update};
  }
  function cellLabel(entry){return entry&&entry.view.selected>=0?entry.view.selected+1:"outside";}
  function populateGlobal(){
    // Keep older stock payloads readable without changing their baked geometry.
    const title=comparison.meta.title.replace(/\s*\|\s*Retail T3 vs stock OBB demake\s*$/i,"");
    document.title=title+" · Mission geometry comparison";
    $("#comparison-title").textContent=title;
    const low=Math.min(source.bounds[0][2],demake.bounds[0][2]),high=Math.max(source.bounds[1][2],demake.bounds[1][2]);
    for(const slider of [$("#z-min"),$("#z-max")]){slider.min=low;slider.max=high;}
    $("#z-min").value=slice.zMin;$("#z-max").value=slice.zMax;updateSlice();
  }
  function bindGlobal(){
    $("#fit-source").addEventListener("click",()=>MissionWireframe.fitCamera(camera,source.bounds));
    $("#fit-demake").addEventListener("click",()=>MissionWireframe.fitCamera(camera,demake.bounds));
    $("#first-person").addEventListener("click",toggleFirstPerson);
    $("#projection").addEventListener("click",event=>{camera.perspective=!camera.perspective;event.currentTarget.textContent=camera.perspective?"Orthographic":"Perspective";});
    $("#z-min").addEventListener("input",event=>{slice.zMin=Math.min(Number(event.target.value),slice.zMax);event.target.value=slice.zMin;updateSlice();});
    $("#z-max").addEventListener("input",event=>{slice.zMax=Math.max(Number(event.target.value),slice.zMin);event.target.value=slice.zMax;updateSlice();});
    $("#reset-slice").addEventListener("click",()=>{slice.zMin=source.bounds[0][2];slice.zMax=source.bounds[1][2];$("#z-min").value=slice.zMin;$("#z-max").value=slice.zMax;updateSlice();});
  }
  function toggleFirstPerson(){
    const enabled=!camera.firstPerson,selected=entries.source.data.cells[entries.source.view.selected]||entries.demake.data.cells[entries.demake.view.selected];
    MissionWireframe.setFirstPerson(camera,enabled,enabled&&selected?selected.interiorPoint:null);
    $("#first-person").textContent=enabled?"Orbit mode":"First person";$("#projection").disabled=enabled;
    if(!enabled)$("#projection").textContent=camera.perspective?"Orthographic":"Perspective";
    $("#navigation-help").textContent=enabled?"WASD move · Q/E down/up · Shift fast · drag look":"Drag orbit · Shift-drag pan · wheel zoom";
    if(enabled)$("canvas",entries.source.root).focus();
  }
  function updateSlice(){for(const entry of Object.values(entries)){entry.view.zMin=slice.zMin;entry.view.zMax=slice.zMax;}$("#z-min-value").value=MissionWireframe.format(slice.zMin);$("#z-max-value").value=MissionWireframe.format(slice.zMax);}
})();
