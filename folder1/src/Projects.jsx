import React from 'react'

const Projects = () => {
    return (
        <div>
            <section>
                <h3>Academic & Personal Projects</h3>
                <ul>
                    <div className="project">
                
                    <h4><li>To-Do Web Application</li></h4>
                    <p>
                        Developed a task management application using
                        Spring Boot, Spring Data JPA, MySQL and Thymeleaf.
                        Implemented create, update, delete and task completion features.
                    </p>
                </div>

                <div className="project">
                    <ul>

                    </ul>
                    <h4><li>Real-Time Chat Application</li><a href="https://github.com/AmanGupta-22/Real-Time-Chat-Application" target='blank'>link</a></h4>
                    
                    <p>
                        Developed a real-time chat application using
                        Spring Boot, WebSocket, STOMP and SockJS.
                    </p>
                </div>

                <div className="project">
                    <h4><li>ATM Machine</li></h4>
                    
                    <p>
                        Developed a Java-based ATM application with PIN
                        verification, balance inquiry, deposit and withdrawal.
                    </p>
                </div>
                </ul>

                
            </section>
        </div>
    )
}

export default Projects
