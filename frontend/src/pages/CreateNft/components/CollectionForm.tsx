import React from "react";
import { Form, Input, Switch, Button, Typography, Image, Upload, FormInstance } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import { useFileUpload } from "hooks/useFileUpload";
import TextArea from "antd/es/input/TextArea";

const { Text } = Typography;

interface CollectionFormValues {
  cname: string;
  anybody: boolean;
  desc?: string;
  base64: string;
}

interface CollectionFormProps {
  form: FormInstance<CollectionFormValues>;
  onFinish: (values: CollectionFormValues) => void;
}

export const CollectionForm: React.FC<CollectionFormProps> = ({ form, onFinish }) => {
  const {
    preview,
    fileSize,
    uploadCost,
    getUploadProps,
    sizeLimits
  } = useFileUpload();

  const uploadProps = getUploadProps((base64: string) => {
    form.setFieldsValue({ base64 });
  });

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
            <Button icon={<UploadOutlined />}>Upload PNG Image</Button>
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
          type="primary"
          htmlType="submit"
          disabled={
            !form.isFieldsTouched(true) ||
            form.getFieldsError().some(({ errors }) => errors.length > 0)
          }
        >
          Create NFT Collection
        </Button>
      </Form.Item>
    </Form>
  );
};