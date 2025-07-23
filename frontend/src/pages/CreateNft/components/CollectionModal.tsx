import React from "react";
import { Modal } from "antd";
import { CollectionForm } from "./CollectionForm";

interface CollectionModalProps {
  visible: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const CollectionModal: React.FC<CollectionModalProps> = ({
  visible,
  onClose,
  onSuccess,
}) => {
  return (
    <Modal
      title="Create NFT Collection"
      open={visible}
      onCancel={onClose}
      footer={null}
      width={800}
    >
      <CollectionForm
        onSuccess={() => {
          onSuccess();
          onClose();
        }}
      />
    </Modal>
  );
};