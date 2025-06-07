import Dropdown from 'react-bootstrap/Dropdown';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function ButtonNav() {
  const [click, setClick] = useState(false);
  const closeMobileMenu = () => setClick(false);
  return (
    <Dropdown>
      <Dropdown.Toggle variant="primary" id="dropdown-basic">
        Profile
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item as={Link} to="/sign-up" onClick={closeMobileMenu}>Sign Up</Dropdown.Item>
        <Dropdown.Item as={Link} to="/sign-out" onClick={closeMobileMenu}>Sign Out</Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}

export default ButtonNav;