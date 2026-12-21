import snapshot from './github.json'
export const { profile } = snapshot
export const owner = 'Unaccepted02'
const summaries = {
  'nz-housing-affordability': '基于 Stats NZ 人口普查数据，比较新西兰及主要城市的租金和家庭收入。',
  'olist-commerce-bi': '用 R、SQLite 和 Power BI 分析巴西电商平台的销售、复购和配送评价。',
  'capital-bikeshare-analysis': '用 R 分析华盛顿特区的共享单车需求，比较工作日和非工作日的骑行模式。',
}
export const projects = snapshot.projects.map(project => ({
  ...project,
  summary: summaries[project.name] || project.description,
}))
export const github = 'https://github.com/' + owner
export const name = profile.name || owner
export const languages = [...new Set(projects.map(project => project.language).filter(Boolean))]
export const route = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path
