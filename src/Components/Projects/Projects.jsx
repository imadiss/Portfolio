import { frenchProjects } from './catalog.fr'
import { useLanguage } from '../../language'
import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ArrowRight, ArrowLeft, Github, X } from 'lucide-react'
import { projects, categories } from './catalog'
import { DocOps, MiniSGBD } from './EngineeringStudies'
import Artwork from './Artwork'
import './Projects.css'

const dashboards = [
  ['vibration', 'Vibration', 'The five machines with the most variable vibration readings, alongside mean vibration and standard deviation.'],
  ['alerts', 'Alerts', 'Critical alerts by sensor type and site, with a breakdown by machine.'],
  ['temperature', 'Temperature', 'Average temperature by site and machine, with an indicator for critical alerts.'],
  ['pressure', 'Pressure', 'Hourly pressure trends by site and the volume of incoming measurements.'],
  ['tables', 'Tables', 'Detailed measurement counts and aggregate statistics by site and machine.']
]

function InduSense(){
  const { t, fr } = useLanguage()
  const [index, setIndex] = useState(0)
  const [file, name, description] = dashboards[index]
  const url = './indusense/' + file + '.jpg'
  return <>
    <figure className="dashboard">
      <figcaption>{t('report')}</figcaption>
      <div role="group" aria-label={t('reportPage')}>
        {dashboards.map(([id,label],i) =>
          <button key={id} aria-pressed={i===index} onClick={()=>setIndex(i)}>{t(label)}</button>
        )}
      </div>
      <a href={url} target="_blank" rel="noopener noreferrer">
        <img src={url} alt={fr ? 'Tableau Power BI · ' + t(name) : name + ' dashboard in Power BI'}/>
        <span className="text-link">{t('fullSize')} <ArrowUpRight size={16}/></span>
      </a>
      <p aria-live="polite">{t(description)}</p>
    </figure>
    <h3>{t('sensors')}</h3>
    <p>{t('indusenseData')}</p>
    <h3>{t('anomalies')}</h3>
    <p>{t('indusenseML')}</p>
  </>
}

function Timetables(){
  const { t } = useLanguage()
  return <>
    <a href="./timetables/home.png" target="_blank" rel="noopener noreferrer">
      <img src="./timetables/home.png" alt={t('ensaHome')}/>
    </a>
    <h3>{t('schedule')}</h3>
    <p>{t('scheduleRoles')}</p>
    <a href="./timetables/lookup.png" target="_blank" rel="noopener noreferrer">
      <img src="./timetables/lookup.png" alt={t('ensaForm')}/>
    </a>
    <p>{t('scheduleDB')}</p>
  </>
}

function AtlasEleven(){
  const { t, fr } = useLanguage()
  const [hours, setHours] = useState(12)
  const rate = hours > 12 ? 1 : 0.5
  return <>
    <h3>{t('standings')}</h3>
    <p>{t('standingsDetail')}</p>
    <h3>{t('cancellation')}</h3>
    <p>{t('refundRules')}</p>
    <figure className="refund-demo">
      <figcaption>{t('refundExample')}</figcaption>
      <label>{t('hoursBefore')}
        <input type="range" min="1" max="24" value={hours}
          aria-valuetext={hours + (fr ? ' h avant le coup d’envoi' : ' hours before kickoff')}
          onChange={event=>setHours(event.target.valueAsNumber)}/>
      </label>
      <output>{hours}{t('beforeKickoff')} {rate * 200} {t('refundAmount')}{rate * 100}%)</output>
    </figure>
  </>
}

function Hadoop(){
  const { t } = useLanguage()
  return <>
    <h3>{t('coordinator')}</h3>
    <p>{t('hadoopSetup')}</p>
    <h3>{t('aggregation')}</h3>
    <p>{t('mapReduce')}</p>
    <p>{t('merge')} <code>hdfs dfs -getmerge</code> {t('plot')}</p>
    <a href="./hadoop/movielens.png" target="_blank" rel="noopener noreferrer">
      <img src="./hadoop/movielens.png" alt={t('movieChart')}/>
    </a>
    <a href="./hadoop/genome.jpg" target="_blank" rel="noopener noreferrer">
      <img src="./hadoop/genome.jpg" alt={t('genomeChart')}/>
    </a>
  </>
}

// Aggregate counts only. Rows group diastolic pressure, columns group systolic pressure.
const pressureBands = [
  ['80+', 42, 176, 173],
  ['60–79', 332, 265, 78],
  ['<60', 187, 48, 18]
]

function HeartAnalysis(){
  const { t, fr } = useLanguage()
  const [percent, setPercent] = useState(false)
  return <>
    <h3>{t('clinicalData')}</h3>
    <p>{t('clinicalCleaning')}</p>
    <figure className="benchmark pressure">
      <figcaption>{t('distribution')}</figcaption>
      <div role="group" aria-label={t('units')}>
        <button aria-pressed={!percent} onClick={()=>setPercent(false)}>{t('count')}</button>
        <button aria-pressed={percent} onClick={()=>setPercent(true)}>{t('share')}</button>
      </div>
      <p>{t('axes')}</p>
      <table aria-label={t(percent ? 'Percentage of all records' : 'Number of records')}>
        <thead><tr><th scope="col">mmHg</th><th scope="col">&lt;120</th><th scope="col">120–149</th><th scope="col">150+</th></tr></thead>
        <tbody>{pressureBands.map(([band,...values])=>
          <tr key={band}><th scope="row">{band}</th>{values.map((value,i)=>
            <td key={i} style={{backgroundColor:'rgba(244,81,36,' + value/650 + ')'}}>
              {percent ? (value*100/1319).toLocaleString(fr ? 'fr-FR' : 'en', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + (fr ? ' %' : '%') : value}
            </td>)}</tr>)}</tbody>
      </table>
      <p>{t('intervals')}</p>
    </figure>
    <h3>{t('relationships')}</h3>
    <p>{t('correlations')}</p>
    <p>{t('heatmap')}</p>
  </>
}

const caseStudies = {
  DocOps, 'Mini-SGBD': MiniSGBD, InduSense, 'ENSA Timetables': Timetables,
  'Atlas Eleven': AtlasEleven, 'Distributed Hadoop Cluster': Hadoop,
  'Heart Attack Risk Analysis': HeartAnalysis
}

function localized(project, fr){
  return fr ? { ...project, ...frenchProjects[project.title] } : project
}

function TechnologyList({tools}){
  return <span className="technologies">
    {tools.split(' · ').map(tool => <span key={tool}>{tool}</span>)}
  </span>
}

function ProjectDialog({project, collection, category, onSelect, onClose}){
  const { t, fr } = useLanguage()
  const dialog = useRef(null)
  const Study = caseStudies[project.title]
  const entry = localized(project, fr)
  const position = collection.indexOf(project)
  const total = collection.length
  useEffect(() => {
    dialog.current.showModal()
  }, [])

  function move(direction){
    dialog.current.scrollTop = 0
    onSelect(collection[(position + direction + total) % total])
  }

  function handleKeys(event){
    if(total < 2 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      event.target.closest('input, textarea, select, [contenteditable], [role="group"]')) return
    if(event.key === 'ArrowLeft' || event.key === 'ArrowRight'){
      event.preventDefault()
      move(event.key === 'ArrowLeft' ? -1 : 1)
    }
  }

  return <dialog ref={dialog} aria-labelledby="project-title" onClose={onClose}
    onKeyDown={handleKeys}
    onClick={event => { if(event.target === event.currentTarget) dialog.current.close() }}>
    <article>
      <div className="project-bar">
        {total > 1 && <>
          <button aria-label={t('Previous project')} aria-keyshortcuts="ArrowLeft" onClick={()=>move(-1)}><ArrowLeft size={18}/></button>
          <button aria-label={t('Next project')} aria-keyshortcuts="ArrowRight" onClick={()=>move(1)}><ArrowRight size={18}/></button>
        </>}
        <span className="project-position" aria-live="polite" aria-atomic="true">
          <span>{category === 'All' && !fr ? 'All projects' : t(category)}</span>
          <b>{position+1} / {total}</b>
          <span className="sr-only">{entry.title}</span>
        </span>
        <button className="close" aria-label={t('closeProject')} onClick={()=>dialog.current.close()}><X size={19}/></button>
        <span className="project-progress" aria-hidden="true" style={{width:(position+1)/total*100+'%'}}/>
      </div>
      <small>{entry.label || project.categories.map(t).join(' · ')}{entry.status && ' · ' + entry.status}</small>
      <h2 id="project-title">{entry.title}</h2>
      <p>{entry.summary}</p>
      <ol className="pipeline" aria-label={t('workflow')}>
        {entry.flow.map((step,i)=><li key={step}>
          {i > 0 && <ArrowRight size={16} aria-hidden="true"/>}
          <span>{step}</span>
        </li>)}
      </ol>
      {Study ? <Study/> : <><p>{entry.detail}</p>{entry.more && <p>{entry.more}</p>}</>}
      <TechnologyList tools={entry.tools}/>
      {project.repository && <a className="btn primary" href={project.repository} target="_blank" rel="noopener noreferrer">
        <Github size={18}/>{fr ? 'Voir le dépôt GitHub' : 'View GitHub repository'}<ArrowUpRight size={16}/>
      </a>}
    </article>
  </dialog>
}

export default function Projects(){
  const { t, fr } = useLanguage()
  const [category, setCategory] = useState('Featured')
  const [selected, select] = useState(null)
  const featured = category === 'Featured'
  const visible = projects.filter(project => featured ? project.featured :
    category === 'All' || project.categories.includes(category))

  return <section id="Projects" className="wrap block">
    <div className="section-title">
      <h2>{t('Projects')}</h2>
      <span className="count" aria-live="polite">{visible.length} {t('of')} {projects.length} {t('projectCount')}</span>
    </div>
    <div className="filters" role="group" aria-label={t('filters')}>
      {categories.map(filter => <button key={filter} aria-pressed={category===filter}
        aria-controls="project-list" onClick={()=>setCategory(filter)}>
        {filter==='All' && !fr ? 'All projects' : t(filter)}
      </button>)}
    </div>
    <div className={featured ? 'cards featured' : 'cards'} id="project-list">
      {visible.map((project,position) => {
        const index = projects.indexOf(project)
        const entry = localized(project, fr)
        return <button key={project.title} className="card" data-tone={position%3}
          data-index={String(position+1).padStart(2,'0')} aria-haspopup="dialog" onClick={()=>select(project)}>
          <Artwork index={index}/>
          {entry.status && <span className="project-status">{entry.status}</span>}
          <span className="card-copy">
            <strong>{entry.title}<ArrowUpRight size={21}/></strong>
            <span className="card-summary">{entry.summary}</span>
            <TechnologyList tools={entry.tools}/>
          </span>
        </button>
      })}
    </div>
    {selected && <ProjectDialog project={selected} collection={visible} category={category}
      onSelect={select} onClose={()=>select(null)}/>}
  </section>
}
