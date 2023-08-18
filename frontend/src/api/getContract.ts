export interface IContract {
  actions: IAction[]
  structs: IStruct[]
  tables: ITables[]
  types: IType[]
}

export interface IAction {
  name: string
  type: string
  ricardian_contract: string
}

export interface IStruct {
  name: string
  base: string
  fields: {
    name: string
    type: string
  }[]
}

export interface ITables {
  name: string
  index_type: string
  key_names: any[]
  key_types: any[]
  type: string
}

export interface IType {
  new_type_name: string
  type: string
}

export const getContract = async (name: string) => {
  return fetch(`/api/getContract/${name}/`)
    .then(r => r.json())
    .then(r => {
      if ('statusCode' in r)
        throw r;
      return r as IContract
    });
};
