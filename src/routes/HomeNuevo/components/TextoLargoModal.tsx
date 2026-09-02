import { Modal } from 'react-bootstrap';

interface TextoLargoModalProps {
  show: boolean;
  onHide: () => void;
  titulo: string;
  cuerpo: string;
}

/** Modal simple para mostrar el texto completo de Misión/Visión desde el bento "Conozcámonos". */
function TextoLargoModal({ show, onHide, titulo, cuerpo }: TextoLargoModalProps) {
  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton style={{ backgroundColor: '#003391', color: 'white' }}>
        <Modal.Title>{titulo}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <p style={{ margin: 0, lineHeight: 1.6, color: '#3a3a3a' }}>{cuerpo}</p>
      </Modal.Body>
    </Modal>
  );
}

export default TextoLargoModal;
