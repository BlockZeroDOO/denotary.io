import React from "react";
import { ObjectViewer } from "../../../../../components";
import { IContract } from "../../../../../api/getContract";

interface IABITab {
  contract: IContract | undefined
}

export const ABITab = ({ contract }: IABITab) => {
  return (
    <div style={{ overflowX: 'auto' }}>
      {contract?.structs && <ObjectViewer data={contract} defaultOpen='open'/>}
    </div>
  )
}
