export function withInstall(component, alias) {
  const install = (app) => {
    const name = component.name || component.__name
    if (name) {
      app.component(name, component)
    }
    if (alias) {
      app.component(alias, component)
    }
  }
  return Object.assign(component, { install })
}
