

`src` --> Inside the src folder, all the actual source code regarding the project will reside, this will not include anykind of test

Lets take a look inside the `src` folder 

- `config` --> In this folder anything and everything regarding any configuration of setup a f a library or modu;e will be done.

-  `routes`--> In this routes folder , we register a route and the corresponding middlewares and controllers.

-  `controllers` --> In controllers we just receive the incoming request and data and pass it to the business layer, and once business layer returns an output, we structure the API response in controllers and send the output.

- `services` --> contains the business logic and interacts with repositories for data from database.

- `Repositories` --> this folder contains all logic which interacts db by writing queries, all raw queries and 
ORM queries.

- `utils` --> contains helper methods, error classes e.t.c





























