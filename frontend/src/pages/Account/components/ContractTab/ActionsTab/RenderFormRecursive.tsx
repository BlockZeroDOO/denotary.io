import React from "react";

export const RecursiveComponent = ({ data }: { data: any }) => {
  return (
    <div style={{ paddingLeft: "20px" }}>

      {JSON.stringify(data, null, 2)}

      {data.fields.map((field: any) => {
        
      })}
      {/*{data.map((parent: any) => {*/}
      {/*  return (*/}
      {/*    <div key={parent.name}>*/}
      {/*      <span>{parent.name}</span>*/}
      {/*      /!* Base Condition and Rendering recursive component from inside itself *!/*/}
      {/*      <div>*/}
      {/*        {parent.children && <RecursiveComponent data={parent.children}/>}*/}
      {/*      </div>*/}
      {/*    </div>*/}
      {/*  );*/}
      {/*})}*/}
    </div>
  );
};
