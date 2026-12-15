import React from 'react';

const WhatsNextSection = () => {
  return (
    <div className="whats-next-section">
      <h5 className="mb-3">¿Qué sigue?</h5>
      <ul className="list-unstyled">
        <li className="mb-2">
          <i className="fa fa-whatsapp text-success me-2"></i>
          Te contactaremos por WhatsApp para confirmar los detalles de entrega de tu pedido
        </li>
        <li className="mb-2">
          <i className="fa fa-truck text-success me-2"></i>
          Tu kit llegará en 3 a 10 días hábiles según tu ciudad (en Medellín, el mismo día o al día siguiente)
        </li>
      </ul>
    </div>
  );
};

export default WhatsNextSection;
