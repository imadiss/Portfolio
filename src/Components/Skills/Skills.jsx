import { useLanguage } from '../../language'
const skills = [
  ['Programming','Python, SQL, Java, JavaScript, React'],
  ['AI & retrieval','LangGraph, MCP, Gemini, ChromaDB, BM25, reciprocal rank fusion'],
  ['Machine learning','PyTorch, Transformers, scikit-learn, XGBoost, MLflow'],
  ['Database systems','PostgreSQL, MySQL, MongoDB, hash indexes, buffered I/O, join algorithms'],
  ['Data engineering','Kafka, PySpark, Delta Lake, Redis, Power BI'],
  ['Web development','FastAPI, Spring Boot, Django, Laravel, React'],
  ['Infrastructure','Docker, Linux, GitHub Actions, Ansible, Proxmox']
]

export default function Skills() {
  const { t } = useLanguage()
  return <>
    <h3 id="Skills">{t('skills')}</h3>
    <dl>{skills.map(([area,tools])=><div key={area}><dt>{t(area)}</dt><dd>{t(tools)}</dd></div>)}</dl>
  </>
}
