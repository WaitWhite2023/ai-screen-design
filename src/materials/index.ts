const materials = [] as any[]

export function register(materials: any) {
  materials.push(materials)
}

const materialMoudules = import.meta.glob('./*/index.ts', { eager: true })

Object.values(materialMoudules).forEach((module) => {
  // @ts-ignore
  module.install(register)
})

const groups = [
  {
    name: '图表',
    icon: 'solar:chart-bold',
    key: 'chart',
  },
  {
    name: '信息',
    icon: 'material-symbols:info ',
    key: 'info',
  },
]

export function getMaterialsByGroup(group: string) {
  return materials.filter((material) => material.group === group)
}

export function getGroups() {
  return groups
}
