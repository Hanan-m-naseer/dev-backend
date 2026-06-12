function insertCustomer(customer) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        id: Math.floor(Math.random() * 1000),
        ...customer
      });
    }, 1000);
  });
}


function validateCustomer(customer) {
  const requiredFields = ["name", "email", "age"];

  const missing = requiredFields.filter(field => !customer[field]);

  const isValid = missing.length === 0;

  const hasValidAge = customer.age > 20;

  return {
    missing,
    isValid,
    hasValidAge
  };
}

async function createCustomer(customer) {

  try {

    const newPayload = {
      ...customer,
      createdAt: new Date(),
    };

    const validation = validateCustomer(newPayload);

    if (!validation.isValid) {
      throw new Error("validation failed");
    }

    if (!validation.hasValidAge) {
      throw new Error("Customer must be older than 20");
    }

    const email = newPayload?.email ?? "no email provided";

    const createdCustomer = await insertCustomer(newPayload);

    const response = {
      ["customer_" + createdCustomer.id]: createdCustomer
    };

    return response;

  } catch (error) {
    console.error("Error creating customer:", error.message);
    throw error;
  } finally {
    console.log("process executed");
  }
}

async function createCustomerController(reqBody) {

  console.log("REQUEST RECEIVED");

  try {

    const result = await createCustomer(reqBody);

    console.log("SUCCESS RESPONSE");

    return result;

  } catch (err) {

    console.log("FAILED RESPONSE");

    return { error: err.message };

  }
}

createCustomerController({
  name: "Hanan",
  email: "hanan@example.com",
  age: 23
});