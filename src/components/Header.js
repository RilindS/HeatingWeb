import React from 'react';
import '../assets/styles/Header.css';

function Header() {
  return (
    <header>
        <div class="container">
            <a href="#" class="logo">AIR CARE</a> 
            <nav class="main-nav">
                <ul>
                    <li>
                        <button class="dropdown-button">Home</button>
                        <ul class="dropdown">
                            <li><a href="#">Homepage Section 1</a></li>
                            <li><a href="#">Homepage Section 2</a></li>
                        </ul>
                    </li>
                    <li>
                        <button class="dropdown-button">About Us</button>
                        <ul class="dropdown">
                            <li><a href="#">About Us Section 1</a></li>
                            <li><a href="#">About Us Section 2</a></li>
                        </ul>
                    </li>
                    <li>
                        <button class="dropdown-button">Services</button>
                        <ul class="dropdown">
                            <li><a href="#">Service 1</a></li>
                            <li><a href="#">Service 2</a></li>
                        </ul>
                    </li>
                    <li>
                        <button class="dropdown-button">Reviews</button>
                        <ul class="dropdown">
                            <li><a href="#">Review Section 1</a></li>
                            <li><a href="#">Review Section 2</a></li>
                        </ul>
                    </li>
                    <li><a href="#" class="button">Contact Us</a></li>
                </ul>
            </nav>
        </div>
    </header>
  );
}

export default Header;
