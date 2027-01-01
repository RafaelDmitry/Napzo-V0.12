// All joints use the same 256-unit stage, including the small ticket preview.
function travelOwl(mode){
 const ink='#351635', purple='#943eac', lilac='#b469cd', cream='#fff6df', white='#fffdf4',
       gold='#ffb629', coral='#f36250', red='#c83748', navy='#354575', sky='#9bdef0', mint='#68d7ba', teal='#177c80';
 const path=(d,fill='none',width=4.8,line=ink)=>`<path d="${d}" fill="${fill}" stroke="${width?line:'none'}" stroke-width="${width}"/>`;
 const paint=(d,c)=>path(d,c,0);
 const line=(d,c=ink,w=3.3)=>path(d,'none',w,c);
 const oval=(x,y,a,b,c,w=0)=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" stroke="${w?ink:'none'}" stroke-width="${w}"/>`;
 const group=(name,s)=>`<g class="${name}">${s}</g>`;
 const at=(t,s)=>`<g transform="${t}">${s}</g>`;
 const mirror=s=>at('translate(256 0) scale(-1 1)',s);
 const stage=(s)=>`<svg class="tripOwl ${mode}" viewBox="0 0 256 250" aria-hidden="true" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
 const shine=d=>line(d,white,4);
 const scarf=path('M76 153Q123 171 179 151L172 177Q128 192 83 175Z',coral)+path('M141 170Q166 167 180 192L153 189L145 202Q133 187 141 170Z',coral,4);
 const footshadow=oval(129,239,81,6,'#362445',0);
 const ground=group('contact',footshadow);
 const coat=(color)=>path('M75 139Q48 173 64 212Q111 236 189 212Q203 170 178 137Z',color)+paint('M65 180Q81 208 116 217Q89 216 67 209Z','#39184842')+line('M128 172V215',ink,3)+oval(138,190,3,3,gold)+oval(138,203,3,3,gold);
 const eye=(x)=>at('translate('+x+' 111)',group('eyelid',
    oval(0,0,12.1,16.1,ink)+oval(-3,-6,4.8,5,white)+oval(4,6,2.3,2.6,cream)));
 const happy=path('M-12 3Q-1 -13 12 2','none',6);
 const mask=paint('M54 114C54 83 89 64 118 87L128 97Q154 65 180 81C207 94 210 132 181 148Q149 169 96 156Q56 146 54 114Z',cream);
 const face=path('M43 100C46 60 88 35 128 35C178 35 218 68 213 117L221 122L210 126L214 134Q193 166 130 166Q69 167 43 135L47 128L35 123L44 117Z',purple)+
    paint('M50 104C56 70 80 51 116 45C86 57 66 80 61 110Z',lilac)+mask+
    oval(74,131,12,6,'#ffb2a5')+oval(182,131,12,6,'#ffb2a5')+
    line('M68 133l3-5m5 5 3-5m97 5 3-5m5 5 3-5','#de7875',2.3);
 const smile=path('M115 125Q128 115 141 125Q130 149 115 125Z',gold,3.5)+paint('M123 131L134 129Q128 140 123 131Z','#ed7750');
 const eyes=group('glance',eye(98)+group('openEye',eye(158))+group('smileEye',at('translate(158 111)',happy)));
 const emblem=oval(128,42,13,13,gold,3.8)+paint('M118 38Q128 31 138 38L136 44L128 51L120 44Z',ink)+oval(128,40,4,4,cream);
 const cap=(color,band)=>path('M50 61Q22 39 61 27Q114 4 179 21Q232 34 209 59L196 72L58 73Z',color)+
   path('M54 55Q120 39 201 54L201 68Q127 57 55 71Z',band,4)+
   path('M53 70Q132 51 203 68Q195 82 165 81Q106 75 80 81Q61 81 53 70Z',navy,4)+
   shine('M62 40Q77 31 97 29')+emblem;
 const head=(hat='',look=eyes)=>group('travelHead',face+look+smile+hat);
 const windowPane=(base)=>path('M16 182V75Q15 19 63 17H191Q239 16 239 71V183Z',base)+
   path('M28 172V77Q28 32 64 32H191Q227 32 227 76V173Z',navy,4)+
   line('M35 120V76Q35 64 39 56M220 121V76',sky,3);
 const sill=(color,band)=>path('M15 179Q122 173 240 179V203Q238 221 215 222H41Q15 222 15 200Z',color)+
    path('M15 191H240V202H15Z',band,3)+shine('M30 185H70');
 const grip=path('M73 164C57 156 39 164 42 182C43 195 74 195 80 182Q85 170 73 164Z',purple)+
    line('M49 175Q52 168 59 169',lilac,4);
 const tilt=content=>group('lean',content);

 if(mode==='train'){
  const hat=cap(teal,coral)+line('M93 40l15 3m40 0 15-3',gold,4);
  const salute=path('M68 170Q40 187 26 144Q17 119 33 99L56 74Q70 65 73 76Q83 76 78 89L58 124L75 147Q82 163 68 170Z',purple)+
    paint('M39 108L65 79L48 113Q34 130 52 156Q26 139 39 108Z',lilac)+
    path('M27 139L59 124L67 137L32 153Z',teal,4)+line('M33 144L61 132',gold,3);
  const crest=path('M105 197L127 181L152 197L128 215Z',cream,3.8)+
    line('M117 197H139M122 192H134M122 202H134',teal,3);
  return stage(windowPane(cream)+tilt(coat(teal)+head(group('peak',hat)))+sill(cream,coral)+crest+
    mirror(grip)+group('saluting',salute));
 }

 if(mode==='bus'){
  const strap=path('M154 35H185V72H154Z',gold,3)+path('M147 63Q141 62 142 72L157 95Q169 106 180 95L198 72Q199 62 190 63Z',cream);
  const pass=path('M37 130L78 132Q85 132 84 140L82 191Q81 198 74 198L34 196Q27 195 28 188L30 137Q30 130 37 130Z',mint,4)+
    paint('M32 141L82 143L81 152L31 150Z',teal)+oval(56,169,11,11,cream)+line('M51 169l4 4 7-8',teal,3);
  const reader=path('M14 198Q14 190 24 190H77Q88 190 88 200V226Q87 233 76 233H23Q14 232 14 224Z',navy)+
    group('validator',oval(51,211,13,13,mint)+line('M43 211l6 5 10-12',ink,4));
  const hand=path('M100 174Q98 191 73 191Q54 193 62 174Q69 163 78 165C85 152 102 154 100 174Z',purple);
  const ribbon=path('M88 66Q59 83 61 60Q63 37 88 56Q112 32 113 58Q116 76 88 66Z',mint,4)+oval(88,60,8,8,gold,3.5);
  return stage(windowPane(gold)+strap+at('translate(18 6) scale(.96)',coat(teal)+head(ribbon))+sill(gold,cream)+mirror(grip)+
    group('busPass',pass+hand)+reader);
 }

 if(mode==='car'){
  const seat=path('M48 98V53Q50 26 84 26H176Q209 26 209 54V105Q231 107 232 134V192Q230 222 199 222H58Q25 222 25 191V132Q27 107 48 98Z',teal)+
   line('M39 180V141Q39 124 52 121M217 180V141Q217 124 207 121',mint,5);
  const neck=path('M85 136C54 106 24 136 43 169Q58 199 99 194Q125 186 113 166L85 136Z',coral)+
    line('M52 148Q51 136 65 138','#ffb88a',5);
  const belt=path('M193 166L210 179L100 226L76 218Z',navy,4)+line('M102 217L194 177',sky,3)+
   path('M78 202L103 211L97 229L71 218Z',coral,4);
  const cuddle=path('M71 184Q52 184 51 166Q53 138 81 148Q103 156 89 173Z',purple,4)+line('M62 158Q68 152 75 156',lilac,4);
  const dozing=group('dozing',line('M86 109Q98 123 110 109M146 109Q158 123 170 109',ink,5.3));
  return stage(seat+coat(gold)+group('cushionLeft',neck)+mirror(neck)+head('',eyes+dozing)+belt+
   group('hugLeft',cuddle)+mirror(group('hugRight',cuddle)));
 }

 if(mode==='motorbike'){
  const tail=path('M88 165Q56 133 5 148L24 164L9 180Q44 164 81 187Z',coral)+line('M27 154Q51 154 70 168',gold,4);
  const visor=path('M49 85Q121 64 207 85L199 134Q127 157 57 134Z','#76d8ec',4)+
   shine('M64 108L84 87M71 119L100 89M172 105L184 92');
  const helmet=path('M39 129C13 56 55 14 125 13C191 10 238 54 217 129L197 146L191 116Q199 81 176 81Q128 75 79 82Q57 81 64 116L58 146Z',gold)+
   path('M101 16Q86 46 91 78L115 77Q111 43 125 13Z',cream,3.8)+shine('M53 56Q61 41 74 36')+
   group('visorPane',visor)+oval(49,94,8,8,navy,3)+oval(207,94,8,8,navy,3);
  const bar=line('M25 187L95 202H161L231 187',ink,12)+line('M25 186L95 201H161L231 186',navy,5);
  const lamp=path('M74 222Q74 185 128 182Q182 185 182 222Z',teal)+oval(128,211,28,24,cream,5)+oval(128,211,19,16,gold)+shine('M117 207L125 199');
  return stage(group('windTail',tail)+coat(teal)+scarf+head(helmet)+bar+lamp+at('translate(-9 7)',grip)+at('translate(9 7)',mirror(grip)));
 }

 if(mode==='plane'){
  const pilot=cap(navy,gold)+paint('M85 36L111 39L113 47L94 44ZM171 36L145 39L143 47L162 44Z',gold);
  const prop=path('M128 166L241 114L206 180L188 167L163 194L165 169Z',cream,4)+
   path('M163 194L165 169L241 114L183 165Z',sky,3.8)+paint('M209 169L219 146L225 149L209 176L194 167L198 161Z',coral);
  const cloud=path('M19 213Q11 184 41 183Q51 164 73 179Q84 166 104 179Q122 153 158 179Q177 163 204 184Q236 179 238 213Z',white)+line('M16 214H239M61 226H155M174 226H200',sky,5);
  const sleeve=path('M72 149Q46 140 42 167Q46 186 89 180Z',navy,4)+line('M55 155L61 179M64 155L71 179',gold,4);
  return stage(tilt(at('translate(0 4) scale(.91)',coat(navy)+head(pilot)+sleeve))+cloud+
    group('paperPlane',prop+path('M128 159C145 148 164 154 159 170Q150 187 128 180Q110 174 128 159Z',purple,4)));
 }

 if(mode==='boat'){
  const sailor=path('M54 53Q40 44 52 30Q62 19 94 22Q125 4 158 20Q207 12 208 37Q209 48 197 56L192 72H61Z',white)+
    path('M57 53Q129 40 199 53L193 73Q123 60 62 73Z',navy,4)+oval(128,49,17,17,cream,3.5)+
    oval(128,41,3,3,cream,3)+line('M128 45V59M120 48H136M117 53Q128 67 139 53',navy,3);
  const ring=oval(129,196,53,38,coral,4.8)+line('M94 171L113 187M165 170L149 187M93 219L110 206M164 219L146 206',cream,16)+oval(129,196,27,17,navy,4);
  const wake=path('M8 210Q29 229 54 207Q79 230 103 207Q128 229 152 207Q178 230 202 207Q225 225 247 210Q233 237 187 233H61Q24 235 8 210Z',sky,4)+line('M43 223L59 221M162 225L177 224',white,4);
  return stage(tilt(coat(cream)+scarf+head(sailor)+ring+at('translate(27 6)',grip)+at('translate(-27 6)',mirror(grip)))+
   group('spray',paint('M14 196Q-3 183 6 179Q14 177 14 196ZM24 190Q18 168 27 170Q34 171 24 190Z',sky))+
   group('waveFront',wake));
 }

 // Walk keeps the hood down so the face and the pin on the chest stay visible.
 const packGreen='#00b3a8', deepGreen='#008886', plum='#723080';
 const backFoot=path('M94 173L117 177L108 207L86 201Z',gold,4)+
   path('M89 196Q97 201 110 201C114 209 129 208 126 224Q124 235 103 232Q79 229 76 216Q75 207 89 196Z',white,4.4)+
   line('M78 212Q97 230 125 222M104 211Q110 208 115 210',ink,3);
 const frontFoot=path('M139 176L159 169L178 196L157 212Z',gold,4)+
   path('M156 201Q185 172 198 193L204 202L166 229Q148 218 156 201Z',white,4.5)+
   path('M165 227C161 214 194 185 203 200C211 211 174 235 165 227Z',purple,4)+
   line('M171 195L175 200',ink,3);
 const pack=path('M89 99Q46 93 39 134C28 172 49 184 83 181L106 132Z',packGreen)+
   path('M38 134Q31 131 47 107L86 109L70 142Z',deepGreen,4)+
   line('M57 141Q50 162 57 177',ink,3.5)+
   path('M43 84Q84 76 95 91L81 113L47 118Z',deepGreen,4)+
   oval(46,101,17,17,packGreen,4)+line('M54 96C47 85 33 96 40 105Q46 111 50 104L48 101',ink,3.6);
 const cord=x=>oval(x,128,4.1,3.2,ink)+path('M'+(x-3)+' 128l-1 14q3 4 8 0l-1 -14Z',cream,2.8);
 const hoodie=path('M84 108Q116 111 137 118Q150 107 169 110Q190 138 171 181Q156 194 109 194Q83 194 73 179Q60 137 84 108Z',purple)+
   path('M73 174Q115 187 174 174Q172 194 111 194Q80 193 73 174Z',plum,3.8)+
   path('M98 179L111 156Q137 161 160 155L167 174Q137 184 98 179Z','#a64abb',3.6)+
   path('M77 114C58 108 71 94 102 103Q123 107 137 118Q151 104 181 101L176 117Q154 112 137 128Q102 103 77 114Z',lilac,4)+
   cord(119)+cord(155)+
   paint('M137 156C134 151 127 147 127 141A10 10 0 1 1 147 141Q147 147 137 156Z',gold)+oval(137,141,4,4,purple);
 const strap=path('M80 110Q117 111 112 141Q109 168 77 177L71 163Q113 137 80 123Z',packGreen,4.3)+
   path('M169 132L176 175Q190 175 186 150L184 125Z',deepGreen,4);
 // Both wings move with the map, including when Zozo looks up.
 const route='M110 147L128 150L149 132L169 136';
 const dot=(r,c)=>oval(0,0,r,r,c);
 const marker=group('mapWalker',group('mapDot',dot(7.4,ink)+dot(5.8,'#ff6348')+dot(2.45,white)));
 const ripple='<circle cx="169" cy="136" r="16" fill="none" stroke="#ee5948" stroke-width="2.6"/>';
 const map=path('M79 168L81 113L120 120L161 109L200 117L196 170L158 164L118 177Z',cream,4.4)+
   paint('M83 116L103 120L100 170L82 166ZM122 122L159 112L156 162L120 174Z','#ffdfb5')+
   line(route,'#d7a9d5',4.2)+group('mapTrail',line(route,purple,4.2))+
   at('translate(110 147)',dot(5.2,purple)+dot(2.4,white))+group('mapRipple',ripple)+marker;
 const wings=path('M186 153C177 127 209 125 215 142Q222 161 205 174Q184 182 173 166Z',purple,4.5)+
   line('M185 151L188 155',ink,3.6)+path('M54 143C59 129 85 120 91 138C106 141 101 162 87 168C66 177 45 163 54 143Z',purple)+
   line('M81 143Q86 137 92 138',ink,3.8);
 const reading=at('translate(0 -7)',group('readEyes',group('rightPupil',eye(96))+
   group('leftPupil',eye(160))))+at('translate(160 105)',group('walkWink',happy));
 const bill=group('walkBill',at('translate(16 7) scale(.875 .855)',
   path('M114 125Q127 115 142 125Q137 148 127 148Q119 146 114 125Z','#ff8474',4)+
   path('M114 125Q126 114 142 125L139 133Q127 129 116 133Z',gold,3.6)));
 const walkHead=group('walkHead',at('translate(32 -8) scale(.79 .78)',face+reading+bill));
 const accents=group('strideMarks',path('M47 53Q39 52 43 45Q45 41 60 51L59 54ZM63 41L52 33Q48 27 55 25Q59 24 68 38ZM73 32L68 19Q67 13 75 14Q81 14 79 31Z',gold,1.8,'#e79016'));
 return stage(ground+at('translate(0 5)',group('stepA',backFoot)+group('stepB',frontFoot))+
   tilt(group('hikePack',pack)+walkHead+hoodie+strap+group('mapFold',map+wings)+accents));
}
