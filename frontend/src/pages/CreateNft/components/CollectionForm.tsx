import React, { useEffect } from "react";
import { Form, Input, Switch, Button as AntdButton, Typography, Image, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useFileUpload } from "hooks/useFileUpload";
import TextArea from "antd/es/input/TextArea";
import { useSelector } from "react-redux";
import { RootState } from "store/store";
import { getSocket } from "utils/socket";
import { Button } from "components/Button";
import styles from "../CreateNft.module.sass";
import message from 'antd/lib/message'

const { Text } = Typography;

interface CollectionFormValues {
  cname: string;
  anybody: boolean;
  desc?: string;
  base64: string;
}

interface CollectionFormProps {
  onSuccess?: () => void;
}

export const CollectionForm: React.FC<CollectionFormProps> = ({ onSuccess }) => {
  const {
    preview,
    fileSize,
    uploadCost,
    getUploadProps,
    sizeLimits,
    reset: resetImageUpload
  } = useFileUpload();

  const [form] = Form.useForm();

  const uploadProps = getUploadProps((base64: string) => {
    form.setFieldsValue({ base64 });
  });

  const isConnected = useSelector((state: RootState) => state.realtime.connected);
  const account = localStorage.getItem('account');
  const transactionResponse = useSelector((state: RootState) => state.realtime.transactionResponse)

  const onFinish = (values: CollectionFormValues) => {
    if (isConnected) {
      const socket = getSocket()
      const data = JSON.stringify({
        action: 'transaction',
        status: 'request',
        args: {
          account: 'gf.nft',
          name: 'cncreate',
          data: {
            ...values,
            anybody: values.anybody ? "1" : "0",
            owner: account,
          }
        },
        result: {}
      })

      socket?.send(data)
      message.info('Please check your phone');
    }
  };

  useEffect(() => {
    const actions = ["cncreate"]
    const action = transactionResponse?.args?.name
    if (account && transactionResponse && actions.includes(action)) {
      switch (transactionResponse.status) {
        case 'rejected':
          message.info("Action cancelled")
          break

        case 'errorChain':
          message.error('The error is occurred')
          break

        case 'success':
          message.success('Action is succeeded')
          form.resetFields()
          resetImageUpload()
          onSuccess?.()
          break

        default:
          break
      }
    }
  }, [transactionResponse, account])

  return (
    <Form form={form} onFinish={onFinish} layout="vertical">
      <Form.Item<CollectionFormValues>
        name="cname"
        label="Collection Name"
        rules={[{ required: true, message: "Please input collection name!" }]}
      >
        <Input placeholder="Enter collection name" />
      </Form.Item>

      <Form.Item<CollectionFormValues>
        name="anybody"
        label="Anyone can create tokens in this collection"
        valuePropName="checked"
      >
        <Switch />
      </Form.Item>

      <Form.Item<CollectionFormValues>
        name="desc"
        label="Description"
      >
        <TextArea rows={4} placeholder="Enter collection description" />
      </Form.Item>

      <Form.Item<CollectionFormValues>
        name="base64"
        label="Collection Image"
        rules={[{ required: true, message: "Please upload an image!" }]}
      >
        <div>
          <Upload {...uploadProps}>
            <AntdButton icon={<UploadOutlined />}>Upload PNG Image</AntdButton>
          </Upload>
          <div style={{ marginTop: 8 }}>
            <Text type="secondary">
              Image size: {sizeLimits.min} KB - {sizeLimits.max} KB
            </Text>
          </div>
          {fileSize > 0 && (
            <div style={{ marginTop: 8 }}>
              <Text strong>
                Upload cost: {uploadCost.toFixed(6)} GFL
              </Text>
            </div>
          )}
          {preview && (
            <div style={{ marginTop: 16 }}>
              <Image
                src={preview}
                alt="Collection preview"
                width={200}
                style={{ maxHeight: 200, objectFit: "contain" }}
              />
            </div>
          )}
        </div>
      </Form.Item>

      <Form.Item>
        <Button
          className={styles.submitBtn}
          type="submit"
          disabled={form.getFieldsError().some(({ errors }) => errors.length > 0)}
        >
          create NFT Collection
        </Button>
      </Form.Item>
    </Form>
  );
};