const series = n => Array.from({length:n},(_,i)=>i)

function Documents(){
  return [2,1,0].map(i=><g key={i} transform={`translate(${135+i*31} ${101-i*3}) skewY(-21)`}>
    <rect x="-47" y="-58" width="102" height="123" rx="5" fill={i===2?'#24221d':i?'#fb7144':'#fff8ed'}/>
    {!i && <>
      <path d="M-31-40h33v9h-33z" fill="#22221e"/>
      {series(8).map(j=><path key={j} strokeWidth="2" d={`M-31 ${j*9-19}h${j%3===2?40:69}`}/>)}
      <rect x="-35" y="-6" width="83" height="18" fill="#ff6137" stroke="none"/>
      <path d="M-30 3h70" strokeWidth="2"/>
    </>}
  </g>)
}

function Storage(){
  return [2,1,0].map(i=><g key={i} transform={`translate(180 ${51+i*39})`}>
    <path d="M-76 0v21a76 21 0 0 0 152 0V0" fill={['#568dec','#e3edff','#282b31'][i]}/>
    <ellipse rx="76" ry="21" fill={i?'#aacbff':'#eaf2ff'}/>
    {i===0 && series(6).map(j=><ellipse key={j} rx={10+j*10} ry={3+j*2.7} strokeWidth="1"/>)}
    {series(12).map(j=><path key={j} d={`M${j*3-65} ${21*Math.sqrt(1-((j*3-65)/76)**2)}v21`} strokeWidth=".8"/>)}
    <circle cx="48" cy="27" r="3" fill="#fff"/>
  </g>)
}

function Signal(){
  return series(40).map(j=><path key={j} strokeWidth="1.25" d={`M-5 ${90+j*1.1} C77 ${218-j*4} 93 ${-86+j*6} 178 ${92+j*.6} S267 ${-38+j*6} 365 ${85+j*.8}`}/>)
}

export default function Artwork({index}){
  return <svg className="art" viewBox="0 0 360 200" stroke="#21231f" strokeWidth="1.5" fill="none" aria-hidden="true">
    <g strokeWidth=".65" opacity=".22" strokeDasharray="3 5">
      <path d="M0 50h360M0 150h360M90 0v200M270 0v200"/>
    </g>
    {index===0 && <Documents/>}
    {index===1 && <Storage/>}
    {index===2 && <Signal/>}
    {index===3 && series(3).map(i=><g key={i} transform={`translate(${85+92*i} ${i===1?62:110})`}>
      <path d="M0 0V-12H0" /><rect x="-35" y="-24" width="70" height="66" fill="#fff7ef"/>
      <path d="M-35-9h70M-35 8h70M-35 25h70M-9-9v51"/>
      <rect x="-35" y="-24" width="70" height="15" fill="#fb7144"/>
      {i!==1 && <path d={`M0-24v-48h${i===0?57:-57}`}/>}
    </g>)}
    {index===4 && <g transform="translate(180 100) rotate(-12)">
      <rect x="-72" y="-46" width="144" height="98" rx="6" fill="#ecf3ff"/>
      <path d="M-70 51 0-5 70 51M-72-45 0 13 72-45Z" fill="#669dfb"/>
      <circle cx="70" cy="-46" r="18" fill="#23231f"/>
    </g>}
    {index===5 && series(42).map(i=><circle key={i} cx={110+i%7*23} cy={43+Math.floor(i/7)*23} r={4+i%6} fill={i%4?'#ecf8e6':'#234938'}/>)}
    {index===6 && <g>
      {series(3).map(i=><g key={i} transform={`translate(0 ${52+i*48})`}>
        <path d={`M83 0H120Q135 0 135 ${(1-i)*24}T154 ${(1-i)*48}H263`}/>
        {series(3).map(j=><rect key={j} x={59+j*20} y="-10" width="15" height="20" rx="2" fill={i===j?'#ff6339':'#fff8ed'}/>)}
      </g>)}
      <circle cx="181" cy="100" r="32" fill="#ff7448"/>
      <circle cx="181" cy="100" r="17" fill="#fff8ed"/>
      {series(4).map(i=><rect key={i} x="242" y={66+i*18} width="54" height="14" rx="4" fill={i===1?'#25251e':'#fff8ed'}/>)}
    </g>}
    {index===7 && <g>
      <path d="M66 38h154v88H128l-28 22v-22H66Z" fill="#f3f7ff"/>
      {series(6).map(i=><path key={i} d={`M201 ${54+i*11}h-${i%3===2?78:116}`} strokeWidth="3"/>)}
      <path d="M165 91h128v59h-25v20l-24-20h-79Z" fill="#669dfb"/>
      <path d="M183 112h92m-63 16h63" strokeWidth="4"/>
    </g>}
    {index===8 && <g transform="rotate(-10 180 100)">
      <rect x="86" y="46" width="188" height="112" rx="13" fill="#274b3a"/>
      <rect x="82" y="40" width="188" height="112" rx="13" fill="#eaf4e8"/>
      <path d="M82 61h188v21H82Z" fill="#274b3a"/>
      <path d="M100 112h22m8 0h22m8 0h22m8 0h22m-112 19h40" strokeWidth="5"/>
      <circle cx="251" cy="139" r="33" fill="#99caaa"/>
      <path d="M251 119v24m0 7v7" strokeWidth="5"/>
    </g>}
    {index===9 && <g>
      <path d="M110 65V35h30m80 0h30v30m0 70v30h-30m-80 0h-30v-30" strokeWidth="3"/>
      <ellipse cx="180" cy="99" rx="46" ry="62" fill="#fff7eb"/>
      <path d="M134 98l46-10 46 10-10 39-36 24-36-24Z" fill="#fc7546"/>
      <path d="M144 107h72m-68 12h64m-59 12h54M145 73l20-4 15 19 15-19 20 4"/>
      <circle cx="160" cy="80" r="4" fill="#222"/><circle cx="200" cy="80" r="4" fill="#222"/>
    </g>}
    {index===10 && <g>
      <rect x="76" y="37" width="208" height="126" rx="8" fill="#f0f6ff"/>
      <path d="M76 58h208M95 48h5m5 0h5m5 0h5"/>
      {series(6).map(i=><rect key={i} x={98+i*28} y={146-[24,36,26,44,40,64][i]} width="19" height={[24,36,26,44,40,64][i]} fill={i===5?'#20231f':'#669dfb'}/>)}
      <path d="M97 105l36-14 32 8 47-24 24 4 25-12" strokeWidth="2.5"/>
    </g>}
    {index===11 && <g>
      <path d="M180 43 94 147h172Z" strokeDasharray="5 4"/>
      {[[180,43],[94,147],[266,147]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
        <rect x="-32" y="-17" width="64" height="34" rx="7" fill="#e9f4e3"/>
        <circle cx="-13" r="8" fill="#7fb497"/><circle cx="13" r="8" fill="#274b3a"/>
      </g>)}
      <path d="M180 79l31 12q0 36-31 50-31-14-31-50Z" fill="#274b3a"/>
      <path d="M166 106l10 10 18-21" stroke="#fff" strokeWidth="3"/>
    </g>}
    {index===12 && <g transform="translate(180 100) rotate(-7)">
      <rect x="-82" y="-56" width="174" height="130" rx="10" fill="#22221e"/>
      <rect x="-88" y="-62" width="174" height="130" rx="10" fill="#fff8ed"/>
      <path d="M-88-32v-20q0-10 10-10H76q10 0 10 10v20Z" fill="#fb7144"/>
      {[-57,55].map(x=><rect key={x} x={x-4} y="-73" width="8" height="25" rx="4" fill="#fff8ed"/>)}
      {series(20).map(i=><rect key={i} x={-75+i%5*31} y={-21+Math.floor(i/5)*21}
        width="24" height="15" rx="2" fill={[1,8,10,19].includes(i)?'#fb7144':i===12?'#22221e':'none'}/>)}
    </g>}
    {index===13 && <g transform="translate(180 100) rotate(-10)">
      <rect x="-98" y="-55" width="196" height="120" rx="12" fill="#22221e"/>
      <rect x="-101" y="-62" width="196" height="120" rx="12" fill="#ecf3ff"/>
      <path d="M37-62V58" strokeDasharray="5 5"/>
      {series(12).map(i=><path key={i} d={`M${49+i*3} -39v74`} strokeWidth={i%3===0?2.5:1}/>)}
      <g transform="translate(-32 -2)">
        <circle r="43" fill="#73a5fc"/>
        <path d="M0-19 18-6 11 15H-11L-18-6Z" fill="#22221e"/>
        {series(5).map(i=><path key={i} transform={`rotate(${i*72})`} d="M0-19V-34L-13-41Q0-45 13-41L0-34" fill="#22221e"/>)}
      </g>
    </g>}
    {index===14 && <g>
      <path d="M180 64v28H93v29m87-29h87v29" strokeWidth="3"/>
      {[[180,51],[93,141],[267,141]].map(([x,y])=><g key={x} transform={`translate(${x} ${y})`}>
        {[0,1].map(row=><g key={row} transform={`translate(0 ${row*24-12})`}>
          <rect x="-47" y="-11" width="94" height="22" rx="4" fill={row?'#8bc2a5':'#f3fcf4'}/>
          <circle cx="-34" r="4" fill="#274b3a"/>
          <path d="M5-3v6m8-6v6m8-6v6m8-6v6m8-6v6"/>
        </g>)}
      </g>)}
    </g>}
    {index===15 && <g transform="translate(180 100)">
      {series(4).map(i=><path key={i} transform={`rotate(${i*90})`} d="M-78-47v-31h31" strokeWidth="3"/>)}
      <ellipse rx="50" ry="66" fill="#fff3ea"/>
      <path d="M-48-18l23-10 25 7 25-7 23 10M-44 29l44-50 44 50-44 36ZM-25-28 0 9l25-37M0-66V65M-43 29 0 9l43 20" stroke="#ad5133"/>
      <path d="M-32-12h14m36 0h14M-15 33h30" strokeWidth="4"/>
      <path d="M-92 5H92" stroke="#ef4616" strokeWidth="3"/>
    </g>}
    {index===16 && <g>
      <path d="M70 42h153v88h-86l-32 26v-26H70Z" fill="#fff"/>
      <path d="M91 64h106M91 83h80M91 102h45" strokeWidth="4"/>
      <path d="M167 83h121v70h-20v20l-29-20h-72Z" fill="#699df6"/>
      <path d="M207 100v11m37-11v11m-40 9q21 31 44 0" strokeWidth="4"/>
    </g>}
    {index===17 && <g>
      <path d="M180 165 111 99C61 46 139 1 180 56 221 1 299 46 249 99Z" fill="#8fc8a8"/>
      <path d="M54 100h85l14-21 17 51 24-77 16 47h96" strokeWidth="4"/>
      <circle cx="54" cy="100" r="6" fill="#fff"/><circle cx="306" cy="100" r="6" fill="#fff"/>
    </g>}
  </svg>
}
