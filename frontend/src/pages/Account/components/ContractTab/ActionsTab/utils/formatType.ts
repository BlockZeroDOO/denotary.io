function expand(mapTypes: any, data: any[]): any {
  return data.map(nestedField => {
    const fieldTypeRaw = nestedField.type;
    const fieldType = fieldTypeRaw.indexOf('[]') > -1 ? fieldTypeRaw.slice(0, -2) : fieldTypeRaw;
    const nestedFields = mapTypes[fieldType];
    if (nestedFields) {
      return {
        name: nestedField.name,
        fields: expand(mapTypes, nestedFields),
      }
    }
    return nestedField;
  });
}

export function formatStupidData(dataName: string, data: any) {
  const mapOfTypes: Record<any, any> = {};
  for (const v of data) {
    mapOfTypes[v.name] = v.fields;
  }

  const result: any[] = [];
  data.forEach((d: any) => {
    const name = d.name;
    const fields = expand(mapOfTypes, d.fields)
    const object = {
      name,
      fields,
    };
    result.push(object);
  })

  const [action] = result.filter(r => r.name === dataName);
  return action;
}
