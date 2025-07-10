import React, { useEffect, useState } from "react";
import styles from "./CreateNft.module.sass";
import { useSelector } from "react-redux";
import { RootState } from "store/store";
import { Form, message } from "antd";
import { useCollections } from "hooks/useCollections";
import { CollectionForm } from "./components/CollectionForm";
import { NftForm } from "./components/NftForm";
import { getSocket } from "utils/socket";


export const CreateNftPage = () => {
  const transactionResponse = useSelector((state: RootState) => state.realtime.transactionResponse)
  const isConnected = useSelector((state: RootState) => state.realtime.connected);
  const account = localStorage.getItem('account');
  const { collections, loading } = useCollections(account);
  const [collectionForm] = Form.useForm();
  const [nftForm] = Form.useForm();

  const handleCreateCollection = (values: any) => {
    if (isConnected) {
      const socket = getSocket()
      const data = JSON.stringify({
        action: 'transaction',
        status: 'request',
        args: {
          account: account,
          name: 'cncreate',
          data: values
        },
        result: {}
      })

      socket?.send(data)
      message.info('Please check your phone');
    }
  };

  const handleCreateNft = (values: any) => {
    console.log(values);
    message.success('NFT form submitted!');
  };

  useEffect(() => {
    const actions = ["cncreate", "store", "issuenft"]
    // @ts-ignore
    if (transactionResponse && actions.includes[transactionResponse.args.name]) {
      switch (transactionResponse.status) {
        case 'rejected':
          message.info("Action cancelled")
          break

        case 'errorChain':
          message.error('The error is occurred');
          break

        case 'success':
          message.success('Action is succeeded')
          break

        default:
          break
      }
    }
  }, [transactionResponse])

  if (!account || !isConnected) {
    return <div className={styles.container}>Please connect if you want to create NFTs</div>;
  }

  if (loading) {
    return <div className={styles.container}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      {collections.length === 0 ? (
        <div className={styles.formContainer}>
          <h1 className={styles.title}>Create NFT Collection</h1>
          <CollectionForm
            form={collectionForm}
            onFinish={handleCreateCollection}
          />
        </div>
      ) : (
        <div className={styles.formContainer}>
          <h1 className={styles.title}>Create NFT</h1>
          <NftForm
            form={nftForm}
            onFinish={handleCreateNft}
            collections={collections}
          />
        </div>
      )}
    </div>
  );
};