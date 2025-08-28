# Use an official node.js a runtime as a parent image
FROM node:22-alpine

# set the working directory in the container
WORKDIR /app

# Copy the package.json and the package-lock files to the container
COPY package*.json . 

# install the dependecies
RUN npm install

# copy rest of the applicatio code
COPY . .   
# Generate Prisma client inside the container
RUN npx prisma generate

# Exppose the port that the app runs on
EXPOSE 5003

# define a command to run the app
CMD ["node", "./src/server.js"]