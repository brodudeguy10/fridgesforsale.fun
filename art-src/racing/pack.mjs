import {NodeIO} from '@gltf-transform/core';
import {ALL_EXTENSIONS} from '@gltf-transform/extensions';
import {dedup,weld,quantize,reorder,meshopt,prune} from '@gltf-transform/functions';
import {MeshoptEncoder,MeshoptDecoder} from 'meshoptimizer';
import fs from 'fs';
await MeshoptEncoder.ready; const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.encoder':MeshoptEncoder,'meshopt.decoder':MeshoptDecoder});
const [src,dst,...names]=process.argv.slice(2); fs.mkdirSync(dst,{recursive:true}); let tot=0;
for(const f of (names.length?names:fs.readdirSync(src).filter(f=>f.endsWith('.glb')))){const d=await io.read(src+'/'+f); await d.transform(dedup(),weld(),meshopt({encoder:MeshoptEncoder,level:'high',quantizePosition:14,quantizeNormal:10,quantizeColor:8})); await io.write(dst+'/'+f,d); const s=fs.statSync(dst+'/'+f).size; tot+=s; console.log(f,(s/1024|0)+' KB');}
console.log('total',(tot/1048576).toFixed(2),'MB');
