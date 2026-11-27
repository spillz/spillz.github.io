(() => {
  "use strict";
  const lineVertex=`attribute vec3 aPosition;uniform mat4 uMatrix;varying float vZ;void main(){vZ=aPosition.z;gl_Position=uMatrix*vec4(aPosition,1.0);}`;
  const lineFragment=`precision mediump float;uniform vec4 uColor;uniform vec2 uZRange;varying float vZ;void main(){if(vZ<uZRange.x||vZ>uZRange.y)discard;gl_FragColor=uColor;}`;
  const surfaceVertex=`attribute vec3 aPosition;attribute vec3 aSurfaceColor;uniform mat4 uMatrix;varying float vZ;varying vec3 vColor;void main(){vZ=aPosition.z;vColor=aSurfaceColor;gl_Position=uMatrix*vec4(aPosition,1.0);}`;
  const surfaceFragment=`precision mediump float;uniform float uOpacity;uniform vec2 uZRange;varying float vZ;varying vec3 vColor;void main(){if(vZ<uZRange.x||vZ>uZRange.y)discard;gl_FragColor=vec4(vColor,uOpacity);}`;

  class WireframeRenderer {
    constructor(canvas,data,camera,view,options={}){
      this.canvas=canvas;this.data=data;this.camera=camera;this.view=view;this.options=options;
      this.pointers=new Map();this.keys=new Set();this.lastFrame=performance.now();
      this.gl=canvas.getContext("webgl",{antialias:true,alpha:false});if(!this.gl)throw new Error("This browser does not provide WebGL.");
      const gl=this.gl;
      this.lineProgram=this.makeProgram(lineVertex,lineFragment);
      this.lineLocations={position:gl.getAttribLocation(this.lineProgram,"aPosition"),matrix:gl.getUniformLocation(this.lineProgram,"uMatrix"),color:gl.getUniformLocation(this.lineProgram,"uColor"),zRange:gl.getUniformLocation(this.lineProgram,"uZRange")};
      this.surfaceProgram=this.makeProgram(surfaceVertex,surfaceFragment);
      this.surfaceLocations={position:gl.getAttribLocation(this.surfaceProgram,"aPosition"),color:gl.getAttribLocation(this.surfaceProgram,"aSurfaceColor"),matrix:gl.getUniformLocation(this.surfaceProgram,"uMatrix"),opacity:gl.getUniformLocation(this.surfaceProgram,"uOpacity"),zRange:gl.getUniformLocation(this.surfaceProgram,"uZRange")};
      this.buffers={mesh:this.makeBuffer(data.meshPositions||[]),structural:this.makeBuffer(data.structuralPositions||[]),collision:this.makeBuffer(data.collisionPositions||[]),cells:this.makeBuffer(data.cellPositions||[]),portals:this.makeBuffer(data.portalPositions||[]),surfaces:this.makeBuffer(data.surfacePositions||[]),surfaceColors:this.makeBuffer(data.surfaceColors||[])};
      this.counts={mesh:(data.meshPositions||[]).length/3,structural:(data.structuralPositions||[]).length/3,collision:(data.collisionPositions||[]).length/3,cells:(data.cellPositions||[]).length/3,surfaces:(data.surfacePositions||[]).length/3};
      this.colors=Object.assign({mesh:[.90,.58,.19,.72],structural:[.94,.29,.22,.88],collision:[1,.30,.77,.96],cells:[.15,.72,.72,.46],isolated:[.52,1,.95,.96],selected:[1,.96,.72,1],portals:[.74,.35,1,1]},options.colors||{});
      this.bindNavigation();this.draw=this.draw.bind(this);requestAnimationFrame(this.draw);
    }
    compile(kind,source){const gl=this.gl,shader=gl.createShader(kind);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(shader));return shader;}
    makeProgram(vertex,fragment){const gl=this.gl,p=gl.createProgram();gl.attachShader(p,this.compile(gl.VERTEX_SHADER,vertex));gl.attachShader(p,this.compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(p));return p;}
    makeBuffer(values){const gl=this.gl,b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(values),gl.STATIC_DRAW);return b;}
    draw(time){
      const dt=Math.min(.1,Math.max(0,(time-this.lastFrame)/1000));this.lastFrame=time;this.updateFirstPerson(dt);this.resize();
      const gl=this.gl,width=this.canvas.clientWidth,height=this.canvas.clientHeight;
      gl.viewport(0,0,this.canvas.width,this.canvas.height);gl.clearColor(.019,.035,.031,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
      const aspect=Math.max(.01,width/Math.max(1,height)),eye=cameraPosition(this.camera),target=this.camera.firstPerson?add(eye,cameraForward(this.camera)):this.camera.target;
      const viewMatrix=lookAt(eye,target,[0,0,1]);
      const projection=this.camera.perspective?perspective(Math.PI*50/180,aspect,Math.max(.02,this.camera.distance/1000),this.camera.distance*20+1000):orthographic(this.camera.distance*aspect*-.5,this.camera.distance*aspect*.5,this.camera.distance*-.5,this.camera.distance*.5,-10000,10000);
      const matrix=multiply(projection,viewMatrix),cells=this.data.cells||[],selected=cells[this.view.selected];
      if(this.view.showSurfaces&&selected&&selected.surfaceCount)this.drawSurfaces(selected.surfaceStart,selected.surfaceCount,matrix);
      gl.useProgram(this.lineProgram);gl.enableVertexAttribArray(this.lineLocations.position);gl.uniform2f(this.lineLocations.zRange,this.view.zMin,this.view.zMax);gl.uniformMatrix4fv(this.lineLocations.matrix,false,matrix);
      if(this.view.showMesh)this.drawLines(this.buffers.mesh,0,this.counts.mesh,this.colors.mesh);
      if(this.view.showStructural)this.drawLines(this.buffers.structural,0,this.counts.structural,this.colors.structural);
      if(this.view.showCollision)this.drawLines(this.buffers.collision,0,this.counts.collision,this.colors.collision);
      if(this.view.showCells&&cells.length){
        if(this.view.isolate){if(selected)this.drawLines(this.buffers.cells,selected.start,selected.count,this.colors.isolated);if(selected){gl.disable(gl.DEPTH_TEST);this.drawLines(this.buffers.portals,selected.portalStart,selected.portalCount,this.colors.portals);gl.enable(gl.DEPTH_TEST);}}
        else{this.drawLines(this.buffers.cells,0,this.counts.cells,this.colors.cells);if(selected){gl.disable(gl.DEPTH_TEST);this.drawLines(this.buffers.cells,selected.start,selected.count,this.colors.selected);gl.enable(gl.DEPTH_TEST);}}
      }
      if(this.options.onFrame)this.options.onFrame(this.camera,eye);requestAnimationFrame(this.draw);
    }
    drawSurfaces(start,count,matrix){
      const gl=this.gl,l=this.surfaceLocations;gl.useProgram(this.surfaceProgram);gl.enableVertexAttribArray(l.position);gl.enableVertexAttribArray(l.color);
      gl.bindBuffer(gl.ARRAY_BUFFER,this.buffers.surfaces);gl.vertexAttribPointer(l.position,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,this.buffers.surfaceColors);gl.vertexAttribPointer(l.color,3,gl.FLOAT,false,0,0);
      gl.uniformMatrix4fv(l.matrix,false,matrix);gl.uniform2f(l.zRange,this.view.zMin,this.view.zMax);gl.uniform1f(l.opacity,clamp(Number(this.view.surfaceOpacity??.45),.05,1));
      if(this.view.surfaceOpacity<1)gl.depthMask(false);gl.drawArrays(gl.TRIANGLES,start,count);gl.depthMask(true);gl.disableVertexAttribArray(l.color);
    }
    drawLines(buffer,start,count,color){if(!count)return;const gl=this.gl;gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.vertexAttribPointer(this.lineLocations.position,3,gl.FLOAT,false,0,0);gl.uniform4fv(this.lineLocations.color,color);gl.drawArrays(gl.LINES,start,count);}
    resize(){const ratio=Math.min(window.devicePixelRatio||1,2),width=Math.max(1,Math.floor(this.canvas.clientWidth*ratio)),height=Math.max(1,Math.floor(this.canvas.clientHeight*ratio));if(this.canvas.width!==width||this.canvas.height!==height){this.canvas.width=width;this.canvas.height=height;}}
    fitBounds(box){fitCamera(this.camera,box);}
    focusCell(cell){if(this.camera.firstPerson&&cell?.interiorPoint)this.camera.position=[...cell.interiorPoint];else if(cell)this.fitBounds(cell.bounds);}
    updateFirstPerson(dt){
      if(!this.camera.firstPerson||!this.keys.size)return;
      const forward=cameraForward(this.camera),flat=normalize([forward[0],forward[1],0]),right=normalize(cross(flat,[0,0,1]));let movement=[0,0,0];
      if(this.keys.has("KeyW"))movement=add(movement,flat);if(this.keys.has("KeyS"))movement=add(movement,scaleVector(flat,-1));if(this.keys.has("KeyD"))movement=add(movement,right);if(this.keys.has("KeyA"))movement=add(movement,scaleVector(right,-1));if(this.keys.has("KeyE"))movement[2]+=1;if(this.keys.has("KeyQ"))movement[2]-=1;
      const length=Math.hypot(...movement);if(length){const speed=this.camera.moveSpeed*(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")?4:1);this.camera.position=add(this.camera.position,scaleVector(movement,speed*dt/length));}
    }
    bindNavigation(){
      const canvas=this.canvas;canvas.tabIndex=0;canvas.addEventListener("contextmenu",event=>event.preventDefault());
      canvas.addEventListener("wheel",event=>{event.preventDefault();if(this.camera.firstPerson)this.camera.position=add(this.camera.position,scaleVector(cameraForward(this.camera),-event.deltaY*this.camera.moveSpeed*.01));else this.camera.distance=clamp(this.camera.distance*Math.exp(event.deltaY*.001),.05,100000);},{passive:false});
      canvas.addEventListener("keydown",event=>{if(["KeyW","KeyA","KeyS","KeyD","KeyQ","KeyE","ShiftLeft","ShiftRight"].includes(event.code)){event.preventDefault();this.keys.add(event.code);}});canvas.addEventListener("keyup",event=>this.keys.delete(event.code));canvas.addEventListener("blur",()=>this.keys.clear());
      canvas.addEventListener("pointerdown",event=>{canvas.focus();canvas.setPointerCapture(event.pointerId);this.pointers.set(event.pointerId,{x:event.clientX,y:event.clientY});canvas.classList.add("dragging");});
      canvas.addEventListener("pointermove",event=>{const previous=this.pointers.get(event.pointerId);if(!previous)return;const current={x:event.clientX,y:event.clientY},dx=current.x-previous.x,dy=current.y-previous.y;this.pointers.set(event.pointerId,current);
        if(this.camera.firstPerson||this.pointers.size===1&&!event.shiftKey&&event.buttons!==2){this.camera.yaw-=dx*.006;this.camera.pitch=clamp(this.camera.pitch+dy*.006,-1.52,1.52);}else{const scale=this.camera.distance/Math.max(250,canvas.clientHeight),forward=normalize(subtract(this.camera.target,cameraPosition(this.camera))),right=normalize(cross(forward,[0,0,1])),up=normalize(cross(right,forward));this.camera.target=add(this.camera.target,add(scaleVector(right,-dx*scale),scaleVector(up,dy*scale)));}});
      const pointerUp=event=>{this.pointers.delete(event.pointerId);if(!this.pointers.size)canvas.classList.remove("dragging");};canvas.addEventListener("pointerup",pointerUp);canvas.addEventListener("pointercancel",pointerUp);
    }
  }
  function createCamera(bounds){const size=subtract(bounds[1],bounds[0]),camera={target:midpoint(bounds[0],bounds[1]),position:midpoint(bounds[0],bounds[1]),yaw:-.75,pitch:.58,distance:100,perspective:true,firstPerson:false,moveSpeed:Math.max(.5,Math.hypot(...size)/180)};fitCamera(camera,bounds);return camera;}
  function fitCamera(camera,box){const size=subtract(box[1],box[0]);camera.target=midpoint(box[0],box[1]);camera.distance=Math.max(1,Math.hypot(...size)*1.15);if(camera.firstPerson)camera.position=midpoint(box[0],box[1]);}
  function setFirstPerson(camera,enabled,position){if(enabled){camera.position=position?[...position]:cameraPosition(camera);camera.firstPerson=true;camera.perspective=true;}else if(camera.firstPerson){camera.target=add(camera.position,scaleVector(cameraForward(camera),camera.distance));camera.firstPerson=false;}}
  function containingCell(data,point,hint=-1,epsilon=1e-4){const cells=data.cells||[],contains=cell=>{if(!cell?.planes?.length)return false;if(cell.bounds&&point.some((value,axis)=>value<cell.bounds[0][axis]-epsilon||value>cell.bounds[1][axis]+epsilon))return false;return cell.planes.every(plane=>plane[0]*point[0]+plane[1]*point[1]+plane[2]*point[2]+plane[3]>=-epsilon);};if(hint>=0&&hint<cells.length&&contains(cells[hint]))return hint;return cells.findIndex(contains);}
  function cameraForward(camera){const horizontal=Math.cos(camera.pitch);return[-Math.cos(camera.yaw)*horizontal,-Math.sin(camera.yaw)*horizontal,-Math.sin(camera.pitch)];}
  function cameraPosition(camera){if(camera.firstPerson)return camera.position;const horizontal=Math.cos(camera.pitch)*camera.distance;return[camera.target[0]+Math.cos(camera.yaw)*horizontal,camera.target[1]+Math.sin(camera.yaw)*horizontal,camera.target[2]+Math.sin(camera.pitch)*camera.distance];}
  function perspective(fov,aspect,near,far){const f=1/Math.tan(fov/2),nf=1/(near-far);return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,(far+near)*nf,-1,0,0,2*far*near*nf,0]);}function orthographic(left,right,bottom,top,near,far){return new Float32Array([2/(right-left),0,0,0,0,2/(top-bottom),0,0,0,0,-2/(far-near),0,-(right+left)/(right-left),-(top+bottom)/(top-bottom),-(far+near)/(far-near),1]);}
  function lookAt(eye,target,up){const z=normalize(subtract(eye,target)),x=normalize(cross(up,z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]);}function multiply(a,b){const out=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)out[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return out;}
  function midpoint(a,b){return a.map((v,i)=>(v+b[i])/2);}function add(a,b){return a.map((v,i)=>v+b[i]);}function subtract(a,b){return a.map((v,i)=>v-b[i]);}function scaleVector(a,s){return a.map(v=>v*s);}function dot(a,b){return a.reduce((sum,v,i)=>sum+v*b[i],0);}function cross(a,b){return[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];}function normalize(a){const length=Math.hypot(...a)||1;return a.map(v=>v/length);}function clamp(v,low,high){return Math.max(low,Math.min(high,v));}function format(v){return Number(v).toFixed(1);}
  window.MissionWireframe={WireframeRenderer,createCamera,fitCamera,setFirstPerson,containingCell,cameraPosition,midpoint,format};
})();
