export const HALF = 90;
export const TANKS = {
  medium:{name:'Ястреб (средний)',hp:1000,speed:14,accel:9,turn:1.5,turret:1.4,dmg:240,pen:170,reload:5,color:0x6f8f3a,
    hull:{front:110,side:60,rear:40},tur:{front:150,side:90,rear:60}},
  heavy:{name:'Бастион (тяжёлый)',hp:1600,speed:9,accel:5,turn:1,turret:.9,dmg:400,pen:200,reload:9,color:0x7d6b52,
    hull:{front:180,side:100,rear:70},tur:{front:230,side:140,rear:100}}
};
const HILLS=[[0,0,9,22],[-55,30,7,18],[55,-30,7,18],[45,45,5,14],[-45,-45,5,14]];
export const height=(x,z)=>HILLS.reduce((s,[hx,hz,h,r])=>s+h*Math.exp(-((x-hx)**2+(z-hz)**2)/(r*r)),0);
// дома: x, z, ширина, глубина, высота
export const HOUSES=[[-28,-18,12,9,7],[28,18,12,9,7],[-25,28,9,11,6],[25,-28,9,11,6],[-62,-8,8,14,6],[62,8,8,14,6],[0,42,16,7,5],[0,-42,16,7,5]];
// разрушаемые ящики
export const CRATES=[];
for(const [x,z] of [[-14,-34],[14,34],[-42,6],[42,-6],[-10,18],[10,-18]])
  for(let i=0;i<4;i++) CRATES.push([x+i*2.4,z]);
