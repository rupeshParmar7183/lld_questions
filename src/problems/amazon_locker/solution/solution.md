Note : while clearing requirment focus on 3 things 
1) Primary capability
2) Error handling
3) Scope boundaries



Primary Capability 
---- Are there different sized compartments? Can a small package go into a large compartment if all the small ones are full?"
--- How does the customer get their code? Do we need to send an SMS or email, or do we just return the code and let some other system handle notification?"

ERROR Handling 
What happens if someone enters the wrong code multiple times? Should we lock them out for security?"
"Can one customer have multiple packages in the system at once? Are access tokens unique per package?"
"How long do the codes last? What happens to a package if it's never picked up?"


Requirements:
1. Carrier deposits a package by specifying size (small, medium, large)
   - System assigns an available compartment of matching size
   - Opens compartment and returns access token, or error if no space
2. Upon successful deposit, an access token is generated and returned
   - One access token per package
3. User retrieves package by entering access token
   - System validates code and opens compartment
   - Throws specific error if code is invalid or expired
4. Access tokens expire after 7 days
   - Expired codes are rejected if used for pickup
   - Package remains in compartment until staff removes it
5. Staff can open all expired compartments to manually handle packages
   - System opens all compartments with expired tokens
   - Staff physically removes packages and returns them to sender
6. Invalid access tokens are rejected with clear error messages
   - Wrong code, already used, or expired - user gets specific feedback

Out of scope:
- How the package gets to the locker (delivery logistics)
- How the access token reaches the customer (SMS/email notification)
- Lockout after failed access token attempts
- UI/rendering layer
- Multiple locker stations
- Payment or pricing



 
ENTITIES (look noun in the requirement )

-Packeage  (handle by other we  only have to means size)
-compartments - Size id ablit to open
-Locker -  best fit , generate code , handle relation
-Access Token - string  (Store in anywhere)


