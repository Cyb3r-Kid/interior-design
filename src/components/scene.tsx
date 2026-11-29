'use client';
import { Canvas,useFrame,useThree } from '@react-three/fiber';
import { ContactShadows,OrbitControls } from '@react-three/drei';
import { useEffect,useMemo,useRef,useState } from 'react';
import { DataTexture,RepeatWrapping,RGBAFormat,PCFShadowMap,Vector3,type Group } from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
function useStoneTexture(){const texture=useMemo(()=>{const size=128,data=new Uint8Array(size*size*4);let seed=64;for(let y=0;y<size;y++)for(let x=0;x<size;x++){seed=(seed*1664525+1013904223)>>>0;const grain=(seed%24)-12;const vein=Math.sin(y*.14+Math.sin(x*.07)*1.7)*4;const i=(y*size+x)*4;data[i]=data[i+1]=data[i+2]=220+grain+vein;data[i+3]=255}const map=new DataTexture(data,size,size,RGBAFormat);map.wrapS=map.wrapT=RepeatWrapping;map.repeat.set(3,3);map.needsUpdate=true;return map},[]);useEffect(()=>()=>texture.dispose(),[texture]);return texture}
function Pavilion({exploded,mobile}:{exploded:boolean;mobile:boolean}){
 const building=useRef<Group>(null),roof=useRef<Group>(null),walls=useRef<Group>(null);const {gl,camera}=useThree();const state=useRef({scroll:0,assembly:0});const cameraStart=useRef(new Vector3(8.5,5.3,8.5));const texture=useStoneTexture();
 useEffect(()=>{gsap.registerPlugin(ScrollTrigger);const section=gl.domElement.closest('.study');if(!section)return;const tween=gsap.to(state.current,{scroll:1,ease:'none',scrollTrigger:{trigger:section,start:'top bottom',end:'bottom top',scrub:.8}});return()=>{tween.scrollTrigger?.kill();tween.kill()}},[gl]);
 useEffect(()=>{const tween=gsap.to(state.current,{assembly:exploded?1:0,duration:1.3,ease:'power2.inOut'});return()=>{tween.kill()}},[exploded]);
 useFrame(({pointer,clock},delta)=>{const lerp=Math.min(1,delta*2);if(building.current){building.current.rotation.y+=((mobile?0:pointer.x*.09)-building.current.rotation.y)*lerp;building.current.position.y=Math.sin(clock.elapsedTime*.35)*.018}if(roof.current)roof.current.position.y=.55*state.current.assembly+Math.sin(clock.elapsedTime*.4)*.018;if(walls.current)walls.current.position.x=.4*state.current.assembly;camera.position.y+=(cameraStart.current.y+state.current.scroll*.5+(mobile?0:pointer.y*.12)-camera.position.y)*lerp;});
 const stone=<meshStandardMaterial color="#d2c4a9" map={texture} roughness={.92}/>;
 const concrete=<meshStandardMaterial color="#d8d3c7" map={texture} roughness={.88}/>;
 const Box=({position,size,kind='stone'}:{position:[number,number,number];size:[number,number,number];kind?:string})=><mesh position={position} castShadow receiveShadow><boxGeometry args={size}/>{kind==='concrete'?concrete:kind==='bronze'?<meshStandardMaterial color="#766248" metalness={.6} roughness={.45}/>:stone}</mesh>;
 return <group ref={building}>
  <Box position={[0,-.28,0]} size={[7.6,.24,6]}/><Box position={[-.45,-.12,-.5]} size={[6.1,.16,4.4]} kind="concrete"/>
  <mesh rotation={[-Math.PI/2,0,0]} position={[.6,-.13,2.1]} receiveShadow><planeGeometry args={[5.1,1.5]}/><meshPhysicalMaterial color="#3e5952" roughness={.22} metalness={.35} clearcoat={1}/></mesh>
  <group ref={walls}>
   <Box position={[-2.6,1.05,-.4]} size={[.3,2.3,3.8]} kind="concrete"/>
   <Box position={[.15,1.05,-2.1]} size={[5.8,2.3,.25]}/><Box position={[1.9,.75,-.5]} size={[1.25,1.7,2.8]}/>
   <Box position={[-1.25,.15,-.2]} size={[1.8,.25,1.5]}/>
  </group>
  <group ref={roof}>
   <Box position={[0,2.3,-.35]} size={[6.3,.22,4.8]} kind="concrete"/>
   <Box position={[1.1,2.48,-1.15]} size={[2.8,.15,2.7]}/>
   {[0,1,2,3,4,5,6].map(i=><Box key={i} position={[-2.5+i*.8,2.16,-.4]} size={[.07,.12,4.2]} kind="bronze"/>)}
  </group>
  {[-2.35,.6,2.7].map(x=><Box key={x} position={[x,1.0,1.4]} size={[.07,2.15,.07]} kind="bronze"/>)}
  <mesh position={[-.85,1.0,1.4]}><boxGeometry args={[2.9,2.08,.035]}/><meshPhysicalMaterial color="#b0c3b7" roughness={.15} metalness={.1} transparent opacity={mobile?.3:.24} clearcoat={mobile?0:1}/></mesh>
  {[0,1,2,3,4].map(i=><Box key={i} position={[-2.2,-.22+i*.055,2.45-i*.18]} size={[1.4,.08,.36]}/>)}
  <mesh position={[3,1.1,-1.6]} rotation={[0,.7,0]} castShadow><torusGeometry args={[.57,.13,8,32]}/><meshStandardMaterial color="#786649" metalness={.5} roughness={.4}/></mesh>
  <Box position={[3,.12,-1.6]} size={[.85,.55,.85]}/>
  {!mobile&&<pointLight position={[-1,1,-.4]} color="#ffca83" intensity={8} distance={4}/>}
 </group>
}
export default function Scene({exploded=false,mobile=false}:{exploded?:boolean;mobile?:boolean}){
 const host=useRef<HTMLDivElement>(null);const [visible,setVisible]=useState(true);
 useEffect(()=>{const element=host.current;if(!element)return;let inView=true;const update=()=>setVisible(inView&&!document.hidden);const observer=new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;update()});observer.observe(element);document.addEventListener('visibilitychange',update);return()=>{observer.disconnect();document.removeEventListener('visibilitychange',update)}},[]);
 return <div ref={host} className="scene-renderer"><Canvas className="scene-canvas" frameloop={visible?'always':'never'} shadows={{type:PCFShadowMap}} dpr={mobile?1:[1,1.5]} camera={{position:[8.5,5.3,8.5],fov:38}} aria-label="Interactive architectural pavilion: textured concrete, travertine platforms, glazed rooms, reflecting pool and bronze sculpture"><color attach="background" args={['#cec4b3']}/><ambientLight intensity={1.3}/><hemisphereLight args={['#fff6e6','#82745e',1.2]}/><directionalLight position={[-4,8,4]} intensity={3} color="#fff0d6" castShadow shadow-mapSize={mobile?[512,512]:[1024,1024]} shadow-camera-left={-7} shadow-camera-right={7} shadow-camera-top={7} shadow-camera-bottom={-7}/><Pavilion exploded={exploded} mobile={mobile}/><ContactShadows position={[0,-.43,0]} opacity={.45} scale={16} blur={3} far={7} frames={1}/><OrbitControls enableZoom={false} enablePan={false} minAzimuthAngle={-.65} maxAzimuthAngle={1.4} minPolarAngle={.65} maxPolarAngle={1.25} target={[0,.6,0]}/></Canvas></div>
}
