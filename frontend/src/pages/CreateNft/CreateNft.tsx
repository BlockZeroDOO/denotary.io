import React from "react";
import styles from "./CreateNft.module.sass";
import { useSelector } from "react-redux";
import { RootState } from "store/store";
import { useCollections } from "hooks/useCollections";
import { CollectionForm } from "./components/CollectionForm";
import { NftForm } from "./components/NftForm";
import { Loader } from "components/Loader";


export const CreateNftPage = () => {
  const isConnected = useSelector((state: RootState) => state.realtime.connected);
  const account = localStorage.getItem('account');
  const { collections, loading, refetch } = useCollections(account);

  const hasCollections = Boolean(collections?.length)

  if (!account || !isConnected) {
    return <div className={styles.container}>Please connect if you want to create NFTs</div>;
  }

  if (account && loading) {
    return (
      <div className={styles.container}>
        <Loader />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {
        hasCollections ?
          <div className={styles.formContainer}>
            <h1 className={styles.title}>Create NFT</h1>
            <NftForm collections={collections} />
          </div> :
          <div className={styles.formContainer}>
            <h1 className={styles.title}>First you need to create the collection</h1>
            <CollectionForm onSuccess={refetch} />
          </div>
      }
    </div>
  );
};