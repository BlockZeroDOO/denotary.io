import React from "react";
import styles from "./CreateNft.module.sass";
import { useSelector } from "react-redux";
import { RootState } from "store/store";
import { Form, message } from "antd";
import { useCollections } from "hooks/useCollections";
import { CollectionForm } from "./components/CollectionForm";
import { NftForm } from "./components/NftForm";


export const CreateNftPage = () => {
  const isConnected = useSelector((state: RootState) => state.realtime.connected);
  const account = localStorage.getItem('account');
  const { collections, loading } = useCollections(account);
  const [collectionForm] = Form.useForm();
  const [nftForm] = Form.useForm();

  const handleCreateCollection = (values: any) => {
    console.log(values);
    message.success('Collection form submitted!');
  };

  const handleCreateNft = (values: any) => {
    console.log(values);
    message.success('NFT form submitted!');
  };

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
          <CollectionForm form={collectionForm} onFinish={handleCreateCollection} />
        </div>
      ) : (
        <div className={styles.formContainer}>
          <h1 className={styles.title}>Create NFT</h1>
          <NftForm form={nftForm} onFinish={handleCreateNft} collections={collections} />
        </div>
      )}
    </div>
  );
};