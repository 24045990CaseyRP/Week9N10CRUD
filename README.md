Technical Stack & Architecture
To complete your README, this section explains the synergy between your mobile frontend and your web backend.

Frontend: React Native
State Management: Uses useState to handle real-time data updates and useEffect to trigger data fetching upon screen loading.

Navigation: Implements @react-navigation/stack to pass data (like id, name, and pic) between the Home and Edit screens.

User Interface: Utilizes FlatList for efficient data rendering and TouchableOpacity to provide interactive feedback for CRUD actions.

Dynamic Search: Features a client-side filter that processes the fullData array to provide instant search results.

Backend: Express & Node.js
RESTful Routing: The server is structured with specific routes to handle the lifecycle of each card:

GET /allcards: Retrieves the complete list of cards from the database.

POST /editcard/:id: Receives updated JSON payloads to modify existing records.

DELETE /deletecard/:id: Removes a specific record based on the unique ID provided in the URL parameters.

Data Format: Communicates exclusively via JSON, ensuring a lightweight and standard data exchange between the Render web service and the mobile app.

Operation,Trigger,Endpoint,Method
Create,Add Card Button,/addcard,POST
Read,Screen Load,/allcards,GET
Update,Update Button,/editcard/:id,POST/PUT
Delete,Delete Button,/deletecard/:id,DELETE
