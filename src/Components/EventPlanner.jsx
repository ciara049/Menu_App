import React from 'react';
import './EventPlanner.css';

const EventPlanner = () => {
    return (
        <div className="event-planner-container">
            <header>
                <h1>Welcome to Event Planner</h1>
            </header>

            <section className="description">
                <p>
                    We help plan memorable personal and corporate events with
                    professional services and creative ideas.
                </p>
                <button className="get-started-button">
                    Get Started
                </button>
            </section>

            <section className="events_categories">
                <ul>
                    <h1>Personal Events</h1>
                    <li>Birthday Parties</li>
                    <li>Weddings</li>
                    <li>Anniversaries</li>
                </ul>

                <ul>
                    <h1>Corporate Events</h1>
                    <li>Conferences</li>
                    <li>Seminars</li>
                    <li>Product Launches</li>
                </ul>
            </section>

            <section className="features">
                <h1>Features</h1>
                <ul>
                    <li>Event Planning</li>
                    <li>Venue Selection</li>
                    <li>Budget Management</li>
                    <li>Customer Support</li>
                </ul>
            </section>

            <section className="testimonials">
                <h1>Testimonials</h1>

                <div>
                    <h2>Maria Santos</h2>
                    <p>Excellent service and well-organized events.</p>
                </div>

                <div>
                    <h2>John Cruz</h2>
                    <p>Professional team and outstanding support.</p>
                </div>
            </section>

            <section className="contact">
                <h2>Contact Us</h2>

                <form>
                    <input type="text" placeholder="Name" />
                    <br />

                    <input type="email" placeholder="Email" />
                    <br />

                    <input type="text" placeholder="Message" />
                    <br />

                    <button type="submit">Submit</button>
                </form>
            </section>
        </div>
    );
};

export default EventPlanner;