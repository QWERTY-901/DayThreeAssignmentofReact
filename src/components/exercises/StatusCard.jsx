import React from 'react';
import styled from 'styled-components';

// Create a styled div that changes color based on the 'type' prop
const CardContainer = styled.div`
  padding: 20px;
  margin: 15px auto;
  max-width: 400px;
  border-radius: 8px;
  color: white;
  font-family: sans-serif;
  font-weight: bold;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);

  /* Logic: If type is success, use green. Else, use red. */
  background-color: ${(props) =>
        props.type === 'success' ? '#2ecc71' : '#e74c3c'};
  
  transition: transform 0.2s ease;
  &:hover {
    transform: scale(1.02);
  }
`;

const StatusCard = ({ type, message }) => {
    return (
        <CardContainer type={type}>
            {type === 'success' ? '✅ ' : '❌ '}
            {message}
        </CardContainer>
    );
};

export default StatusCard;