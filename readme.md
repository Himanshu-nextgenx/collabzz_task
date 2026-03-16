npm install for installing dependencies 

npm run dev for start node js server 

npm run dev:start for starting server with nodemon 

/// .env 

PORT=5000
MONGO_URI=mongodb+srv://*************************************************
JWT_SECRET=***************



@post
for  register api => http://localhost:5000/register 
it takes username email password 
email and username must unique 

@post 
for login api => http://localhost:5000/login

@post 
for create task  http://localhost:5000/tasks

title, discription , assignedto and status is madetory 

@get
for get tasks =>http://localhost:5000/tasks
and we can also use this api for filteration 

http://localhost:5000/tasks?status=done


@get 
for get a single task => http://localhost:5000/tasks/:id

we can give the task id to it like http://localhost:5000/tasks/69b7ccbe4de85ce0cab01b83jh


@put 

for updating the tasking =>
http://localhost:5000/tasks/:id

its also taskes the particular task id which have to be updated 
http://localhost:5000/tasks/69b7ccbe4de85ce0cab01b83

@delete 

for deleting the task http://localhost:5000/tasks/:id

its also taskes the particular task id which have to be deleted 

http://localhost:5000/tasks/69b7ccbe4de85ce0cab01b83jh





