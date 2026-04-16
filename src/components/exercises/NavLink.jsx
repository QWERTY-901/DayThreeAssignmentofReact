import React from 'react';
import styled from 'styled-components';

const StyledAnchor = styled.a`
  text-decoration: none;
  font-size: 1.2rem;
  font-weight: 600;
  color: #2c3e50;
  padding: 10px;
  transition: color 0.3s ease;

  /* Standard CSS Nesting for Hover */
  &:hover {
    color: red;
  }

  /* Responsive Logic: Hide if screen width is less than 600px */
  @media (max-width: 600px) {
    display: none;
  }
`;

const NavLink = ({ text, href = "#" }) => {
    return <StyledAnchor href={href}>{text}</StyledAnchor>;
};

export default NavLink;