import React, { useEffect, useState } from "react";
import styles from "./CreateNft.module.sass";
import { useSelector } from "react-redux";
import { RootState } from "store/store";
import { Button, Form, Input, Select, Upload, Switch, message, DatePicker, InputNumber, Image, Space, Typography } from "antd";
import { UploadOutlined } from '@ant-design/icons';
import type { UploadProps } from 'antd';
import TextArea from "antd/es/input/TextArea";
import dayjs from 'dayjs';
import { NftCollectionSearchItem, searchCollections } from "api/searchCollections";

const { Dragger } = Upload;
const { Text } = Typography;

const MAX_FILE_SIZE_BYTES = 409600;
const MIN_FILE_SIZE_BYTES = 1024;
const COST_PER_BYTE = 0.0002;

const TIME_UNITS = [
  { value: 'millisecond', label: 'Millisecond', multiplier: 0.001 },
  { value: 'second', label: 'Second', multiplier: 1 },
  { value: 'minute', label: 'Minute', multiplier: 60 },
  { value: 'hour', label: 'Hour', multiplier: 3600 },
  { value: 'day', label: 'Day', multiplier: 86400 },
  { value: 'week', label: 'Week', multiplier: 604800 },
  { value: 'month', label: 'Month', multiplier: 2592000 },
  { value: 'year', label: 'Year', multiplier: 31536000 },
];

const cleanBase64 = (base64: string) => {
  return base64.replace(/^data:image\/\w+;base64,/, '');
};

const bytesToKB = (bytes: number) => (bytes / 1024).toFixed(2);

export const CreateNftPage = () => {
  const isConnected = useSelector((state: RootState) => state.realtime.connected);
  const account = localStorage.getItem('account');
  const [collections, setCollections] = useState<NftCollectionSearchItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [collectionForm] = Form.useForm();
  const [nftForm] = Form.useForm();
  const [collectionPreview, setCollectionPreview] = useState<string>('');
  const [nftPreview, setNftPreview] = useState<string>('');
  const [fileSize, setFileSize] = useState<number>(0);
  const [uploadCost, setUploadCost] = useState<number>(0);

  useEffect(() => {
    if (account) {
      setLoading(true)
      const loadCollections = async () => {
        try {
          const response = await searchCollections('cowner', account, 1, 0)
          if (response?.total >= 0) {
            setCollections(response.result);
          }
        } catch {
          console.error("Failed to fetchCollection");
        } finally {
          setLoading(false)
        }
      };
      loadCollections();
    }
  }, [account]);

  const calculateUploadCost = (size: number) => {
    const cost = size * COST_PER_BYTE;
    setUploadCost(cost);
    return cost;
  };

  const collectionUploadProps: UploadProps = {
    accept: 'image/png',
    maxCount: 1,
    beforeUpload: (file) => {
      const isPNG = file.type === 'image/png';
      if (!isPNG) {
        message.error('You can only upload PNG files!');
        return Upload.LIST_IGNORE;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        message.error(`Image must be smaller than ${bytesToKB(MAX_FILE_SIZE_BYTES)} KB`);
        return Upload.LIST_IGNORE;
      }

      if (file.size < MIN_FILE_SIZE_BYTES) {
        message.error(`Image must be larger than ${bytesToKB(MIN_FILE_SIZE_BYTES)} KB`);
        return Upload.LIST_IGNORE;
      }

      setFileSize(file.size);
      calculateUploadCost(file.size);

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        setCollectionPreview(result);
        collectionForm.setFieldsValue({ base64: result });
      };

      return false;
    },
    onRemove: () => {
      setCollectionPreview('');
      setFileSize(0);
      setUploadCost(0);
      collectionForm.setFieldsValue({ base64: undefined });
    }
  };

  const nftUploadProps: UploadProps = {
    accept: 'image/png',
    maxCount: 1,
    beforeUpload: (file) => {
      const isPNG = file.type === 'image/png';
      if (!isPNG) {
        message.error('You can only upload PNG files!');
        return Upload.LIST_IGNORE;
      }

      if (file.size > MAX_FILE_SIZE_BYTES) {
        message.error(`Image must be smaller than ${bytesToKB(MAX_FILE_SIZE_BYTES)} KB`);
        return Upload.LIST_IGNORE;
      }

      if (file.size < MIN_FILE_SIZE_BYTES) {
        message.error(`Image must be larger than ${bytesToKB(MIN_FILE_SIZE_BYTES)} KB`);
        return Upload.LIST_IGNORE;
      }

      setFileSize(file.size);
      calculateUploadCost(file.size);

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        setNftPreview(result);
        nftForm.setFieldsValue({ base64: result });
      };

      return false;
    },
    onRemove: () => {
      setNftPreview('');
      setFileSize(0);
      setUploadCost(0);
      nftForm.setFieldsValue({ base64: undefined });
    }
  };

  const handleCreateCollection = (values: any) => {
    const formData = {
      cname: values.cname,
      anybody: values.anybody ? 1 : 0,
      desc: values.desc,
      base64: cleanBase64(values.base64)
    };
    console.log(formData);
    message.success('Collection form submitted! Check console for data');
  };

  const handleCreateNft = (values: any) => {
    const freezeTime = values.freezetime ? dayjs(values.freezetime).unix() : null;
    const lifetime = (values.lifetimeAmount || 0) *
      (TIME_UNITS.find(u => u.value === values.lifetimeUnit)?.multiplier || 0);

    const formData = {
      collectionId: values.collectionId,
      tname: values.tname,
      base64: cleanBase64(values.base64),
      desc: values.desc,
      url: values.url,
      creatorfee: values.creatorfee,
      freezetime: freezeTime,
      lifetime: lifetime || 0
    };
    console.log(formData);
    message.success('NFT form submitted! Check console for data');
  };

  if (!account || !isConnected) {
    return <div className={styles.container}>Please connect if you want to create NFTs</div>;
  }

  if (loading) {
    return <div className={styles.container}>Loading...</div>;
  }

  if (collections.length === 0) {
    return (
      <div className={styles.container}>
        <h1 className={styles.title}>Create NFT Collection</h1>
        <Form
          form={collectionForm}
          onFinish={handleCreateCollection}
          layout="vertical"
          className={styles.formContainer}
        >
          <Form.Item
            name="cname"
            label="Collection Name"
            rules={[{ required: true, message: 'Please input collection name!' }]}
          >
            <Input placeholder="Enter collection name" />
          </Form.Item>

          <Form.Item
            name="anybody"
            label="Anyone can create tokens in this collection"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>

          <Form.Item
            name="desc"
            label="Description"
          >
            <TextArea rows={4} placeholder="Enter collection description" />
          </Form.Item>

          <Form.Item
            name="base64"
            label="Collection Image"
            rules={[{ required: true, message: 'Please upload an image!' }]}
          >
            <div>
              <Upload {...collectionUploadProps}>
                <Button icon={<UploadOutlined />}>Upload PNG Image</Button>
              </Upload>
              <div style={{ marginTop: 8 }}>
                <Text type="secondary">
                  Image size: {bytesToKB(MIN_FILE_SIZE_BYTES)} KB - {bytesToKB(MAX_FILE_SIZE_BYTES)} KB
                </Text>
              </div>
              {fileSize > 0 && (
                <div style={{ marginTop: 8 }}>
                  <Text strong>
                    Upload cost: {uploadCost.toFixed(6)} GFL
                  </Text>
                </div>
              )}
              {collectionPreview && (
                <div style={{ marginTop: 16 }}>
                  <Image
                    src={collectionPreview}
                    alt="Collection preview"
                    width={200}
                    style={{ maxHeight: 200, objectFit: 'contain' }}
                  />
                </div>
              )}
            </div>
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              disabled={!collectionForm.isFieldsTouched(true) ||
                !!collectionForm.getFieldsError().filter(({ errors }) => errors.length).length}
            >
              Create NFT Collection
            </Button>
          </Form.Item>
        </Form>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Create NFT</h1>
      <Form
        form={nftForm}
        onFinish={handleCreateNft}
        layout="vertical"
        className={styles.formContainer}
      >
        <Form.Item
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

        <Form.Item
          name="tname"
          label="NFT Name"
          rules={[{ required: true, message: 'Please input NFT name!' }]}
        >
          <Input placeholder="Enter NFT name" />
        </Form.Item>

        <Form.Item
          name="base64"
          label="NFT Image"
          rules={[{ required: true, message: 'Please upload an image!' }]}
        >
          <div>
            <Dragger {...nftUploadProps}>
              <p className="ant-upload-drag-icon">
                <UploadOutlined />
              </p>
              <p className="ant-upload-text">Click or drag PNG file to upload</p>
              <p className="ant-upload-hint">
                Only single PNG file is allowed ({bytesToKB(MIN_FILE_SIZE_BYTES)} KB - {bytesToKB(MAX_FILE_SIZE_BYTES)} KB)
              </p>
            </Dragger>
            {fileSize > 0 && (
              <div style={{ marginTop: 8 }}>
                <Text strong>
                  Upload cost: {uploadCost.toFixed(6)} GFL
                </Text>
              </div>
            )}
            {nftPreview && (
              <div style={{ marginTop: 16 }}>
                <Image
                  src={nftPreview}
                  alt="NFT preview"
                  width={200}
                  style={{ maxHeight: 200, objectFit: 'contain' }}
                />
              </div>
            )}
          </div>
        </Form.Item>

        <Form.Item
          name="desc"
          label="Description"
        >
          <TextArea rows={4} placeholder="Enter NFT description" />
        </Form.Item>

        <Form.Item
          name="url"
          label="URL"
        >
          <Input placeholder="Enter URL associated with this NFT" />
        </Form.Item>

        <Form.Item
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

        <Form.Item
          name="freezetime"
          label="Freeze Time"
          extra="Time when your token is defrosted. If it is empty, then this token will not be frozen"
        >
          <DatePicker style={{ maxWidth: 300 }} />
        </Form.Item>

        <Form.Item
          label="Lifetime"
          extra="Time in seconds after which, after creation, the NFT will be destroyed. If 0, then this token will live forever"
        >
          <Space.Compact>
            <Form.Item
              name="lifetimeAmount"
              noStyle
              rules={[{ type: 'number', min: 0 }]}
            >
              <InputNumber placeholder="Amount" style={{ width: 200 }} />
            </Form.Item>
            <Form.Item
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
            disabled={!nftForm.isFieldsTouched(true) ||
              !!nftForm.getFieldsError().filter(({ errors }) => errors.length).length}
          >
            Create NFT
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};