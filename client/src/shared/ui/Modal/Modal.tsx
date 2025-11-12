import React from 'react';
import { Modal } from 'antd';

type Props = {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

export const AntDModal: React.FC<Props> = ({ open, onClose, children }) => {
  return (
    <Modal open={open} onCancel={onClose} footer={null}>
      {children}
    </Modal>
  );
};
