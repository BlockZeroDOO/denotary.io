import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Select,
  Typography,
  Image,
  Space,
  DatePicker,
  InputNumber,
  Upload,
  message
} from 'antd';
import { cleanBase64, TIME_UNITS } from '../createNft.constants';
import { useFileUpload } from 'hooks/useFileUpload';
import { UploadOutlined } from "@ant-design/icons";
import TextArea from "antd/es/input/TextArea";
import { NftCollectionSearchItem } from "api/searchCollections";
import type { UploadProps } from 'antd';
import dayjs from 'dayjs';
import { useSelector } from "react-redux";
import { RootState } from "store/store";
import { getSocket } from "utils/socket";
import { getActions, IActionDetailed } from "api/getActions";
import { formatDate } from "library/formatDate";
import { getTransaction } from "api/getTransaction";
import { Button } from "components/Button";
import styles from "../CreateNft.module.sass";

const { Text } = Typography;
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
  storedActions: IActionDetailed[]
}

interface NftFormProps {
  collections: NftCollectionSearchItem[];
}

export const NftForm: React.FC<NftFormProps> = ({
  collections
}) => {
  const [form] = Form.useForm();
  const [assetId, setAssetId] = useState<string>("")

  const {
    preview,
    fileSize,
    uploadCost,
    getUploadProps,
    sizeLimits,
    reset: resetImageUpload
  } = useFileUpload();

  const uploadProps = getUploadProps((base64: string) => {
    form.setFieldsValue({ base64 });
  });

  const isConnected = useSelector((state: RootState) => state.realtime.connected);
  const account = localStorage.getItem('account');
  const transactionResponse = useSelector((state: RootState) => state.realtime.transactionResponse)

  const [storeActions, setStoreActions] = useState<IActionDetailed[]>([])

  const getStoreActions = async (id: string) => {
    try {
      const response = await getActions(id, 100, 0);
      const storeActions = response.actions.filter((action) => action.act.name === "store")
      setStoreActions(storeActions)
    } catch(err) {
      console.log(`[NftForm]: failed to fetch store actions; ${err}`)
    }
  }

  const sendStoreAction = () => {
    if (isConnected) {
      const socket = getSocket()

      const data = JSON.stringify({
        action: 'transaction',
        status: 'request',
        args: {
          account: 'gf.asset',
          name: 'store',
          data: {
            issuer: account,
            owner: account,
            base64: cleanBase64(preview)
          }
        },
        result: {}
      })

      socket?.send(data)
      message.info('Please check your phone');
    }
  }

  const handleSelectStoredItem = async (val: string) => {
    try {
      const response = await getTransaction(val)
      const createAction = response.actions.filter((action) => action.act.name === "created")
      const assetId = createAction[0].act.data.id
      setAssetId(assetId)
    } catch(err) {
      console.log(`[NftForm]: failed to fetch transaction by id; ${err}`)
    }
  }

  const onFinish = (values: any) => {
    if (isConnected) {
      const socket = getSocket()
      const lifetimeUnit = TIME_UNITS.find((unit) => unit.value === values.lifetimeUnit)
      const lifetime = values.lifetimeAmount ? lifetimeUnit!.multiplier * values.lifetimeAmount : "0"
      const freezetime = values.freezetime ? String(values.freezetime.unix()) : "0"
      const creatorfee = values.creatorfee ? String(values.creatorfee) : "0"

      const data = JSON.stringify({
        action: 'transaction',
        status: 'request',
        args: {
          account: 'gf.asset',
          name: 'issuenft',
          data: {
            id: String(values.collectionId),
            tname: values.tname,
            creatorfee: creatorfee,
            url: values.url,
            asset_id: assetId,
            freezetime: freezetime,
            lifetime: lifetime,
            immutable: {},
            mutables: {}
          }
        },
        result: {}
      })

      socket?.send(data)
      message.info('Please check your phone');
    }
  };

  useEffect(() => {
    if (preview) sendStoreAction()
  }, [preview]);

  useEffect(() => {
    if (account) getStoreActions(account)
  }, []);

  useEffect(() => {
    const actions = ["store", "issuenft"]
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
          if (action === "store") {
            getStoreActions(account)
          }
          if (action === "issuenft") {
            form.resetFields()
            resetImageUpload()
          }
          break

        default:
          break
      }
    }
  }, [transactionResponse, account])

  const hasStoreActions = Boolean(storeActions?.length)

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

      {
        hasStoreActions ? (
          <Form.Item<NftFormValues>
            name="storedActions"
            label="Asset"
            rules={[{ required: true, message: 'Please select an asset!' }]}
          >
            <Select placeholder="Select an asset" onSelect={handleSelectStoredItem} style={{ height: 60 }}>
              {storeActions.map((item, idx) => (
                <Select.Option key={idx} value={item.trx_id}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 20
                    }}
                  >
                    <img src={`data:image/png;base64,${item.act.data.base64}`} height={60} alt="stored asset" />
                    <div>Stored on {formatDate(item.timestamp, 'yyyy.MM.dd hh:mm:ss aa')}</div>
                  </div>
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
        ) : (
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
        )
      }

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
          className={styles.submitBtn}
          type="submit"
          disabled={form.getFieldsError().some(({ errors }) => errors.length > 0)}
        >
          Create NFT
        </Button>
      </Form.Item>
    </Form>
  );
};