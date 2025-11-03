module.exports = [
  {
    method: "POST",
    path: "/StartOrder",
    handler: async (req, res) => {
      // você pode ler req.body se quiser
      res.status(200).json({ value: "OK" });
    }
  },
  {
    method: "POST",
    path: "/Orders",
    handler: async (req, res) => {
        // mock simples: cria novo ID e devolve
        const newOrder = {
        OrderID: "mock-" + Date.now(),
        CustomerID: req.body.CustomerID || "MockCustomer",
        Description: req.body.Description || "Nova Ordem",
        Priority: req.body.Priority || "Medium",
        Status: "Open",
        CreatedAt: new Date().toISOString(),
        UpdatedAt: new Date().toISOString()
        };
        res.status(201).json(newOrder);
    }
   },
  {
    method: "POST",
    path: "/CompleteOrder",
    handler: async (req, res) => {
      res.status(200).json({ value: "OK" });
    }
  }
];

