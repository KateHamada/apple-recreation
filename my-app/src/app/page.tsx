"use client"
import 'bootstrap/dist/css/bootstrap.min.css';
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import './style.css';
import { Container, Nav, Navbar, Row, Col, Button } from "react-bootstrap";
import { Apple, Search, Bag } from 'react-bootstrap-icons';

const TopMenu = () => (
  <Navbar id="topMenu">
    <Container className="container-fluid d-flex justify-content-center align-items-center">
      <Nav.Link href="#" className="text-white mx-3"><Apple /></Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">Store</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">Mac</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">iPad</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">iPhone</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">Watch</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">Vision</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">Airpods</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">TV & Home</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">Entertainment</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">Accessories</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3">Support</Nav.Link>
      <Nav.Link href="#" className="text-white mx-3"><Search size={14}/></Nav.Link>
      <Nav.Link href="#" className="text-white mx-3"><Bag size={14}/></Nav.Link>
    </Container>
  </Navbar>
)

const MainPage = () => (
  <main className="flex-fill">
    <section className="info-bar-b text-center text-white py-5">
      <h1>iPhone 17 Pro</h1>
      <h3>All out Pro.</h3>
      <div className="mt-3">
        <Button variant="light" className="rounded-pill px-4 me-2 learn-btn">Learn More</Button>
        <Button variant="outline-light" className="rounded-pill px-4 buy-btn">Buy</Button>
      </div>
    </section>

    <section className="pro"></section>

    <section className="info-bar-w text-center text-black py-5">
      <h1>iPhone Air</h1>
      <h3>The thinnest iPhone ever.</h3>
      <h3>With the power of pro inside.</h3>
      <div className="mt-3">
        <Button variant="dark" className="rounded-pill px-4 me-2 learn-btn">Learn More</Button>
        <Button variant="outline-light" className="rounded-pill px-4 buy-btn">Buy</Button>
      </div>
    </section>

    <section className="air"></section>
  </main>
)

const Footer = () => (
  <footer className="mt-auto py-3" id="footer">
    <Container className="fluid text-secondary small px-5">
      <div className="footer-top pt-3 mt-4 text-muted">
        <p> 1. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. 
          Not all devices are eligible for credit. You must be at least the age of majority to be eligible to trade in for credit or for an Apple Gift Card. 
          Trade-in value may be applied toward qualifying new device purchase, or added to an Apple Gift Card. 
          Actual value awarded is based on receipt of a qualifying device matching the description provided when estimate was made. 
          Sales tax may be assessed on full value of a new device purchase. In-store trade-in requires presentation of a valid photo ID (local law may require saving this information). 
          Offer may not be available in all stores and may vary between in-store and online trade-in. Some stores may have additional requirements. 
          Apple or its trade-in partners reserve the right to refuse, cancel, or limit quantity of any trade-in transaction for any reason. 
          More details are available from Apple&apos;s trade-in partner for trade-in and recycling of eligible devices. Restrictions and limitations may apply.
        </p>
        <p>
          Available in the U.S. on <u>apple.com</u>, in the Apple Store app, and at Apple Stores.
        </p>
        <p>
          To access and use all Apple Card features and products available only to Apple Card users, you must add Apple Card to Wallet on an iPhone or iPad that
          supports and has the latest version of iOS or iPadOS. Apple Card is subject to credit approval, available only for qualifying applicants in the United
          States, and issued by Goldman Sachs Bank USA, Salt Lake City Branch.
        </p>
        <p>
          Apple Payments Services LLC, a subsidiary of Apple Inc., is a service provider of Goldman Sachs Bank USA for Apple Card and Savings accounts.
          Neither Apple Inc. nor Apple Payments Services LLC is a bank.
        </p>
        <p>
          If you reside in the U.S. territories, please call Goldman Sachs at 877-255-5923 with questions about Apple Card.
        </p>
        <p>
            Learn more about how Apple Card applications are evaluated at{" "}
            <a
              href="https://support.apple.com/kb/HT209218"
              className="footer-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              support.apple.com/kb/HT209218
            </a>
            .
          </p>

          <p>A subscription is required for Apple Arcade, Apple Fitness+, Apple Music, and Apple TV+.</p>

          <p>Features are subject to change. Some features, applications, and services may not be available in all regions or all languages.</p>
      </div>
    </Container>
    <Container className="fluid px-5">
      <Row className="footer-top border-top pt-4">
        <Col xs={6} md={2} className="mb-3">
          <h6>Shop and Learn</h6>
          <ul className="list-unstyled">
            <li><a href="#">Store</a></li>
            <li><a href="#">Mac</a></li>
            <li><a href="#">iPad</a></li>
            <li><a href="#">iPhone</a></li>
            <li><a href="#">Watch</a></li>
            <li><a href="#">Vision</a></li>
            <li><a href="#">AirPods</a></li>
            <li><a href="#">TV & Home</a></li>
            <li><a href="#">AirTag</a></li>
            <li><a href="#">Accessories</a></li>
            <li><a href="#">Gift Cards</a></li>
          </ul>
          <h6>Apple Wallet</h6>
          <ul className="list-unstyled">
            <li><a href="#">Wallet</a></li>
            <li><a href="#">Apple Card</a></li>
            <li><a href="#">Apple Pay</a></li>
            <li><a href="#">Apple Cash</a></li>
          </ul>
        </Col>

        <Col xs={6} md={2} className="mb-3">
          <h6>Account</h6>
          <ul className="list-unstyled">
            <li><a href="#">Manage Your Apple Account</a></li>
            <li><a href="#">Apple Store Account</a></li>
            <li><a href="#">iCloud.com</a></li>
          </ul>

          <h6 className="mt-3">Entertainment</h6>
          <ul className="list-unstyled">
            <li><a href="#">Apple One</a></li>
            <li><a href="#">Apple TV+</a></li>
            <li><a href="#">Apple Music</a></li>
            <li><a href="#">Apple Arcade</a></li>
            <li><a href="#">Apple Fitness+</a></li>
            <li><a href="#">Apple News+</a></li>
            <li><a href="#">Apple Podcasts</a></li>
            <li><a href="#">Apple Books</a></li>
            <li><a href="#">App Store</a></li>
          </ul>
        </Col>

                <Col xs={6} md={2} className="mb-3">
          <h6>Apple Store</h6>
          <ul className="list-unstyled">
            <li><a href="#">Find a Store</a></li>
            <li><a href="#">Genius Bar</a></li>
            <li><a href="#">Today at Apple</a></li>
            <li><a href="#">Group Reservations</a></li>
            <li><a href="#">Apple Camp</a></li>
            <li><a href="#">Apple Store App</a></li>
            <li><a href="#">Certified Refurbishment</a></li>
            <li><a href="#">Apple Trade In</a></li>
            <li><a href="#">Financing</a></li>
            <li><a href="#">Carrier Deals at Apple</a></li>
            <li><a href="#">Order Status</a></li>
            <li><a href="#">Shopping Help</a></li>
          </ul>
        </Col>

        <Col xs={6} md={3} className="mb-3">
          <h6>For Business</h6>
          <ul className="list-unstyled">
            <li><a href="#">Apple and Business</a></li>
            <li><a href="#">Shop for Business</a></li>
          </ul>

          <h6 className="mt-3">For Education</h6>
          <ul className="list-unstyled">
            <li><a href="#">Apple and Education</a></li>
            <li><a href="#">Shop for K-12</a></li>
            <li><a href="#">Shop for College</a></li>
          </ul>

          <h6 className="mt-3">For Healthcare</h6>
          <ul className="list-unstyled">
            <li><a href="#">Apple and Healthcare</a></li>
          </ul>

          <h6 className="mt-3">For Government</h6>
          <ul className="list-unstyled">
            <li><a href="#">Apple and Government</a></li>
            <li><a href="#">Shop for Veterans and Military</a></li>
            <li><a href="#">Shop for State and Local Employees</a></li>
            <li><a href="#">Shop for Federal Employees</a></li>
          </ul>
        </Col>

        <Col xs={6} md={3} className="mb-3">
          <h6>Apple Values</h6>
          <ul className="list-unstyled">
            <li><a href="#">Accessibility</a></li>
            <li><a href="#">Education</a></li>
            <li><a href="#">Environment</a></li>
            <li><a href="#">Inclusion and Diversity</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Racial Equity and Justice</a></li>
            <li><a href="#">Supply Chain Innovation</a></li>
          </ul>

          <h6 className="mt-3">About Apple</h6>
          <ul className="list-unstyled">
            <li><a href="#">Newsroom</a></li>
            <li><a href="#">Apple Leadership</a></li>
            <li><a href="#">Career Opportunities</a></li>
            <li><a href="#">Investors</a></li>
            <li><a href="#">Ethics & Compliance</a></li>
            <li><a href="#">Events</a></li>
            <li><a href="#">Contact Apple</a></li>
          </ul>
        </Col>
      </Row>

      <div className="pt-3 mt-3 small text-muted">
        <p>
          More ways to shop: <u className="blue-text">Find an Apple Store</u> or <u className="blue-text">other retailer</u> near you.
          Or call <u className="blue-text">1-800-MY-APPLE</u> (1-800-692-7753).
        </p>
      </div>

      <div className="border-top pt-3 mt-3 small text-muted">
        <p className="footer-left">
          Copyright © 2025 Apple Inc. All rights reserved.&nbsp;
          <span className="ms-2 footer-links">
            <a href="#">Privacy Policy</a> |&nbsp;
            <a href="#">Terms of Use</a> |&nbsp;
            <a href="#">Sales and Refunds</a> |&nbsp;
            <a href="#">Legal</a> |&nbsp;
            <a href="#">Site Map</a>
          </span>
          <span className="float-right">United States</span>
        </p>
      </div>
    </Container>
  </footer>
)

export default function Home() {
  return (
    <main>
      <TopMenu />
      <MainPage />
      <Footer />
    </main>
  );
}