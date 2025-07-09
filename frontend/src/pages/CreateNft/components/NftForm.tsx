import React from "react";
import {
  Form,
  Input,
  Select,
  Button,
  Typography,
  Image,
  Space,
  DatePicker,
  InputNumber,
  Upload,
  FormInstance
} from 'antd';
import { TIME_UNITS } from '../createNft.constants';
import { useFileUpload } from 'hooks/useFileUpload';
import { UploadOutlined } from "@ant-design/icons";
import TextArea from "antd/es/input/TextArea";
import { NftCollectionSearchItem } from "api/searchCollections";
import type { UploadProps } from 'antd';
import dayjs from 'dayjs';

const { Text, Title } = Typography;
const { Dragger } = Upload;

interface NftFormValues {
  collectionId: string;
  tname: string;
  base64: string;
  desc?: string;
  url?: string;
  creatorfee?: number;
  freezetime?: dayjs.Dayjs;
  lifetimeAmount?: number;
  lifetimeUnit?: string;
}

interface NftFormProps {
  form: FormInstance<NftFormValues>;
  onFinish: (values: NftFormValues) => void;
  collections: NftCollectionSearchItem[];
}

export const NftForm: React.FC<NftFormProps> = ({
                                                  form,
                                                  onFinish,
                                                  collections
                                                }) => {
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
    <Form<NftFormValues>
      form={form}
      onFinish={onFinish}
      layout="vertical"
    >
      <Form.Item<NftFormValues>
        name="collectionId"
        label="Collection"
        rules={[{ required: true, message: 'Please select a collection!' }]}
      >
        <Select placeholder="Select a collection">
          {collections.map((collection) => (
            <Select.Option key={collection.cid} value={collection.cid}>
              {collection.cname}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item<NftFormValues>
        name="tname"
        label="NFT Name"
        rules={[{ required: true, message: 'Please input NFT name!' }]}
      >
        <Input placeholder="Enter NFT name" />
      </Form.Item>

      <Form.Item<NftFormValues>
        name="base64"
        label="NFT Image"
        rules={[{ required: true, message: 'Please upload an image!' }]}
      >
        <div>
          <Dragger {...uploadProps as UploadProps}>
            <p className="ant-upload-drag-icon">
              <UploadOutlined />
            </p>
            <p className="ant-upload-text">Click or drag PNG file to upload</p>
            <p className="ant-upload-hint">
              Only single PNG file is allowed ({sizeLimits.min} KB - {sizeLimits.max} KB)
            </p>
          </Dragger>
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
                alt="NFT preview"
                width={200}
                style={{ maxHeight: 200, objectFit: 'contain' }}
              />
            </div>
          )}
        </div>
      </Form.Item>

      <Form.Item<NftFormValues>
        name="desc"
        label="Description"
      >
        <TextArea rows={4} placeholder="Enter NFT description" />
      </Form.Item>

      <Form.Item<NftFormValues>
        name="url"
        label="URL"
      >
        <Input placeholder="Enter URL associated with this NFT" />
      </Form.Item>

      <Form.Item<NftFormValues>
        name="creatorfee"
        label="Creator Fee"
        extra="How many percent of the purchase of NFT will be listed to you as the Creator"
        rules={[
          {
            type: 'number',
            min: 0,
            max: 100,
            message: 'Must be between 0 and 100'
          }
        ]}
      >
        <InputNumber
          style={{ width: 200 }}
          placeholder="Enter percentage (0-100)"
        />
      </Form.Item>

      <Form.Item<NftFormValues>
        name="freezetime"
        label="Freeze Time"
        extra="Time when your token is defrosted. If it is empty, then this token will not be frozen"
      >
        <DatePicker
          style={{ maxWidth: 300 }}
        />
      </Form.Item>

      <Form.Item
        label="Lifetime"
        extra="Time in seconds after which, after creation, the NFT will be destroyed. If 0, then this token will live forever"
      >
        <Space.Compact>
          <Form.Item<NftFormValues>
            name="lifetimeAmount"
            noStyle
            rules={[{ type: 'number', min: 0 }]}
          >
            <InputNumber
              placeholder="Amount"
              style={{ width: 200 }}
            />
          </Form.Item>
          <Form.Item<NftFormValues>
            name="lifetimeUnit"
            noStyle
            initialValue="second"
          >
            <Select>
              {TIME_UNITS.map(unit => (
                <Select.Option key={unit.value} value={unit.value}>
                  {unit.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        </Space.Compact>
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
          Create NFT
        </Button>
      </Form.Item>
    </Form>
  );
};