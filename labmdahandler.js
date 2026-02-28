import {
  ApiGatewayManagementApiClient,
  PostToConnectionCommand,
} from "@aws-sdk/client-apigatewaymanagementapi";

const activeUsers = new Map();

const sendMessageToClient = async (connectionId, message, callbackUrl) => {
  const chat = message?.chat;
  const client = new ApiGatewayManagementApiClient({ endpoint: callbackUrl });
  chat.users.forEach(async (user) => {
    if (user._id == message.sender._id)
      return console.log("cannot send it to itself");
    try {
      const command = new PostToConnectionCommand({
        ConnectionId: activeUsers.get(user._id),
        Data: JSON.stringify(message),
      });
      await client.send(command);
      console.log("Message sent successfully:", response);
    } catch (error) {
      console.log(error);
    }
  });
};

const setupConnection = async (connectionId, user) => {
  if (activeUsers.has(user?._id)) return;

  await activeUsers.set(user?._id, connectionId);
};

export const handler = async (event) => {
  let body = {};

  if (event.requestContext) {
    const domain = event.requestContext.domainName;
    const stage = event.requestContext.stage;
    const callbackUrl = `https://${domain}/${stage}`;
    const connectionId = event.requestContext.connectionId;
    const routeKey = event.requestContext.routeKey;
    console.log("outside connection: ", routeKey);
    if (event?.body) {
      body = JSON.parse(event?.body);
    }
    // body =JSON.parse(event?.body || '{}');

    switch (routeKey) {
      case "$connect":
        console.log("print connection: ", routeKey);
        console.log("event: ", event);
        console.log("connectionId: ", connectionId);
        break;
      case "$disconnect":
        console.log("disconnected: ", connectionId);
        await activeUsers.delete(connectionId);
        break;
      case "$default":
        console.log("inside default ");
        break;
      case "newMessage":
        console.log("Body received: ", body);
        await sendMessageToClient(connectionId, body?.message, callbackUrl);
        break;
      case "setupConnection":
        console.log("Connection Setup: ", body);
        await setupConnection(connectionId, body.user);
        // code
        break;
      default:
        break;
    }
  }
  // TODO implement
  const response = {
    statusCode: 200,
    body: JSON.stringify("Hello from Lambda!"),
  };
  return response;
};

// {"action": "setupConnection", "user": {"_id": "1"}}
// const sendMessageToClient = async (connectionId, message, callbackUrl) => {
//   const chat = message?.chat;
//   const client = new ApiGatewayManagementApiClient({ endpoint: callbackUrl });
//   chat.users.forEach(async(user) => {
//     if (user._id !== message.sender._id) {
//       console.log("user id: ",user._id,"connection id: ",activeUsers.get(`${user._id}`), "sender id: ",message.sender._id, "active user: ",activeUsers);
//       console.log(typeof connectionId, typeof activeUsers.get(`${user._id}`));
//       const command = new PostToConnectionCommand({
//         ConnectionId: connectionId,
//         Data: JSON.stringify(message),
//       });
//       console.log(command);
//     try {
//       const response= await client.send(command);
//       console.log("Message sent successfully:", response);
//     } catch (error) {
//       console.log(error);
//     }
//     }
//   });

// };
const obj = {
  action: "newMessage",
  message: {
    chat: { users: [{ _id: 1 }, { _id: 2 }] },
    sender: { _id: 1 },
    message: "Kya haal hai bhai",
  },
};
JSON.stringify(obj);
// {"action": "newMessage", "message": {"chat":{"users": '[{"_id": "1"}, {"_id":"2"}]'}, "sender": {"_id": "1"}, "content": "Kya haal hai bhai"}}

// const AWS = require("aws-sdk");
// const ENDPOINT = "mn0yf81zj0.execute-api.us-east-1.amazonaws.com/production/";
// const client = AWS.ApiGatewayManagementApi({ endpoint: ENDPOINT });

// const sendToOne = async (id, body) => {
//   try {
//     await client
//       .postToConnection({
//         ConnectionId: id,
//         Data: Buffer.from(JSON.stringify(body)),
//       })
//       .promise();
//   } catch (e) {
//     console.log(e);
//   }
// };

// export const handler = async (event) => {
//   let body = {};
//   if (event.requestContext) {
//     const { connectionId, routeKey } = event.requestContext;
//     body = JSON.parse(event.body || "{}");

//     switch (routeKey) {
//       case "$connect":
//         // code
//         break;
//       case "$disconnect":
//         // code
//         break;
//       case "$default":
//         // code
//         break;
//       case "newMessage":
//         await sendToOne(connectionId, {
//           PrivateMessage: "this is a privateMesssage",
//         });
//         break;
//       case "setupConnection":
//         // code
//         break;
//       default:
//         break;
//     }
//   }
//   // TODO implement
//   const response = {
//     statusCode: 200,
//     body: JSON.stringify("Hello from Lambda!"),
//   };
//   return response;
// };
