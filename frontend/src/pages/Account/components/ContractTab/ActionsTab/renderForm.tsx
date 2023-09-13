import React, { useState } from "react";
import { IContract } from "../../../../../api/getContract";
import { Button, Form, Input, Switch, Tag, Tooltip } from "antd";

const renderActionItem = (forms: any, structs: any, key: string, fields: any, ext: any) => {
  if (fields.type === 'name') {
    forms.push(
      <React.Fragment key={key}>
        <Form.Item label={fields.name}>
          <Tooltip placement="topLeft" title="Account name contain 13 symbols with . symbol" color="#108ee9"
                   arrowPointAtCenter>
            {!ext &&
                <Input placeholder="Account name" type="text" name={fields.name} data-i_key={key}
                       data-in_type={fields.type}
                       required/>}
            {ext && <Tag>{fields.name}</Tag>}
          </Tooltip>
        </Form.Item>
      </React.Fragment>
    );
  } else if (fields.type === 'asset') {
    forms.push(
      <React.Fragment key={key}>
        <Form.Item label={fields.name}>
          <Tooltip placement="topLeft" title="Asset contain float and symbol in UpperCase as 0.0000 CFF"
                   color="#108ee9"
                   arrowPointAtCenter>
            {!ext && <Input placeholder="0.0000 CFF" type="text" name={fields.name} required/>}
            {ext && <Tag>{fields.name}</Tag>}
          </Tooltip>
        </Form.Item>
      </React.Fragment>
    );
  } else if (fields.type === 'int' || fields.type === 'int8' || fields.type === 'int16' || fields.type === 'int32' || fields.type === 'int64' || fields.type === 'uint8' || fields.type === 'uint16' || fields.type === 'uint32' || fields.type === 'uint64') {
    forms.push(
      <React.Fragment key={key}>
        <Form.Item label={fields.name}>
          <Tooltip placement="topLeft" title={"Number " + fields.type + " as 1"} color="#108ee9" arrowPointAtCenter>
            {!ext && <Input placeholder="1234" type="numeric" name={fields.name} required/>}
            {ext && <Tag>{fields.name}</Tag>}
          </Tooltip>
        </Form.Item>
      </React.Fragment>
    );
  } else if (fields.type === 'uint128' || fields.type === 'uint256') {
    forms.push(
      <React.Fragment key={key}>
        <Form.Item label={fields.name}>
          <Tooltip placement="topLeft" title="Hexadecimal as 0x1" color="#108ee9" arrowPointAtCenter>
            {!ext && <Input placeholder="0x1d" type="text" name={fields.name} required/>}
            {ext && <Tag>{fields.name}</Tag>}
          </Tooltip>
        </Form.Item>
      </React.Fragment>
    );
  } else if (fields.type === 'bool') {
    forms.push(
      <React.Fragment key={key}>
        <Form.Item label={fields.name}>
          <Tooltip placement="topLeft" title="Boolean as 1 or 0" color="#108ee9" arrowPointAtCenter>
            {!ext && <Switch checkedChildren="true" unCheckedChildren="false" defaultChecked/>}
            {ext && <Tag>{fields.name}</Tag>}
          </Tooltip>
        </Form.Item>
      </React.Fragment>
    );
  } else if (fields.type === 'symbol') {
    forms.push(
      <React.Fragment key={key}>
        <Form.Item label={fields.name}>
          <Tooltip placement="topLeft" title="token symbol as 4,SYM" color="#108ee9" arrowPointAtCenter>
            {!ext && <Input placeholder="4,SYM" type="text" name={fields.name} required/>}
            {ext && <Tag>{fields.name}</Tag>}
          </Tooltip>
        </Form.Item>
      </React.Fragment>
    );
  } else if (fields.type === 'string') {
    forms.push(
      <React.Fragment key={key}>
        <Form.Item label={fields.name}>
          <Tooltip placement="topLeft" title="Just any text as string" color="#108ee9" arrowPointAtCenter>
            {!ext && <Input placeholder="String" type="text" name={fields.name}/>}
            {ext && <Tag>{fields.name}</Tag>}
          </Tooltip>
        </Form.Item>
      </React.Fragment>
    );
  } else {
    var type = fields.type
    forms.push(
      <React.Fragment key={key + '_' + type}>
        <Tag>{type}</Tag>
        <Tooltip placement="topLeft"
                 title={"Enter text for input " + type + ", who contain some structure as JSON object with exactly columns"}
                 color="#108ee9" arrowPointAtCenter>
          {!ext && <Input placeholder="String" type="text" name={fields.name} required/>}
          {ext && <Tag>{fields.name}</Tag>}
        </Tooltip>
        <br></br>
      </React.Fragment>
    );
    fields.type = fields.type.toString().replace('[]', '');
    for (var i = 0; i < structs.length; i++) {
      if (fields.type === structs[i].name) {
        for (var ii = 0; ii < structs[i].fields.length; ii++) {
          forms = renderActionItem(forms, structs, key + '_' + i + '_' + ii, structs[i].fields[ii], true);
        }
      }
    }
  }
  return forms;
}

export const RenderForm = ({ actionName, contract }: { actionName: string, contract: IContract }) => {
  const [state, setState] = useState<any>({
    // tokens,
    // data,
    // forceUpdate,
    // api,
    // wallet,
    accountAddress: [],
    accountTokens: [],
    contractTables: [],
    contractTableForm: [],
    contractTableLastKey: [],
    contractTableJson: [],
    contractTableRows: [],
    contractActions: [],
    contractActionForm: [],
    inputChanged: {},
    isContract: false
  })


  const structs = contract.structs;
  let forms: any[] = []
  for (let i = 0; i < structs.length; i++) {
    if (actionName === structs[i].name) {
      for (let ii = 0; ii < structs[i].fields.length; ii++) {
        forms = renderActionItem(forms, structs, 'action_form_' + i + '_' + ii, structs[i].fields[ii], false)
      }
    }
  }

  const handleInput = (event: any) => {
    //event.preventDefault();
    const key = event.target.getAttribute("data-in_key")
    let type = event.target.getAttribute("data-in_type")
    let inputChanged = state[key];
    inputChanged = event.target.value;
    // console.log('handleInput', key, type, inputChanged)
    setState({ [key]: inputChanged });
  }


  const submitAction = async (e: any) => {
    e.preventDefault();
    var action_name = e.currentTarget.getAttribute("action_name")
    console.log('submitAction', action_name)
    //const json = await api('getAccount', id);
    const formData = new FormData(e.currentTarget);
    let action_params: Record<any, any> = {};
    for (let [key, value] of formData.entries()) {
      action_params[key] = value;
    }

    console.log(action_name, action_params)
    // var trx = await wsAction({
    //   account: this.state.data.account.account_name,
    //   name: action_name,
    //   data: action_params
    // });
    // console.log('submitAction - wsAction', action_params, trx)
    // if (trx.error) {
    //   var descr = <React.Fragment key="result_notify">
    //     <Tag color="red">{action_name}</Tag>
    //     {trx.error}
    //   </React.Fragment>
    //   notify('bottomLeft', 'warning', 'Error [' + action_name + '] action', trx.error)
    // } else {
    //   var descr = <React.Fragment key="result_notify">
    //     <Tag color="lime-inverse">{action_name}</Tag>
    //     <Tag>{"CPU: " + trx.result.processed.receipt.cpu_usage_us}</Tag>
    //     <Tooltip placement="topLeft" title={"Transaction confirmed and have trx_id " + trx.result.transaction_id + ""}
    //              color="#108ee9" arrowPointAtCenter>
    //       {trx.result.transaction_id.substring(0, 30) + "..."}
    //     </Tooltip>
    //   </React.Fragment>
    //   //<Link onClick={this.state.forceUpdate} to={'/transaction/' + trx.result.transaction_id}>{trx.result.transaction_id.substring(0,10)}</Link>
    //   notify('bottomLeft', 'success', 'Success [' + action_name + '] action', descr)
    //   }
  }

  return (
    <React.Fragment>
      <Form
        labelCol={{ span: 5 }}
        wrapperCol={{ span: 10 }}
        layout="vertical"
        size="small"
        onFinish={(event: any) => submitAction(event)}
        onChange={(event) => handleInput(event)}
        // action_name={action_name}
      >
        <Form.Item label="Action name">
          <b>{actionName}</b>
        </Form.Item>
        {forms}
        <Form.Item>
          <Button type="primary" htmlType="submit">
            Submit action
          </Button>
        </Form.Item>
      </Form>
    </React.Fragment>
  )


}
