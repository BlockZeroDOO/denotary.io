import { set } from "lodash";

function expand(mapTypes: any, data: any[]): any {
  return data.map(nestedField => {
    const fieldTypeRaw = nestedField.type;
    const hasBrackets = fieldTypeRaw.indexOf('[]') > -1
    const fieldType = hasBrackets ? fieldTypeRaw.slice(0, -2) : fieldTypeRaw;
    const nestedFields = mapTypes[fieldType];

    if (nestedFields) {
      return {
        name: nestedField.name,
        fields: expand(mapTypes, nestedFields),
      }
    } else if (hasBrackets) {
      return {
        name: nestedField.name,
        fields: [{
          name: fieldType,
          type: 'asset'
        }]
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

export const formatFormData = (formData: any) => {
  const actionParams: any = {}
  for (const [key, value] of formData.entries()) {
    set(actionParams, key, value)
  }
  return actionParams
}
