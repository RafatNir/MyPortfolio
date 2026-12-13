describe("Portfolio E2E", () => {
  it("loads the home page with headline, navbar and footer", () => {
    cy.visit("/");
    cy.get("nav").should("be.visible");
    cy.get("h1").should("contain.text", "Thoughtful digital work");
    cy.get('img[alt="Portrait of Rafat Islam"]').should("be.visible");
    cy.contains("Built with React").should("be.visible");
  });

  it("navigates with the Home page buttons", () => {
    cy.visit("/");
    cy.contains("a", "Meet me").click();
    cy.location("pathname").should("eq", "/about");
    cy.visit("/");
    cy.contains("a", "View projects").click();
    cy.location("pathname").should("eq", "/projects");
  });

  it("visits every page through the navbar", () => {
    cy.visit("/");
    ["/about", "/projects", "/education", "/services", "/contact"].forEach((path) => {
      cy.get(`nav a[href="${path}"]`).first().click();
      cy.location("pathname").should("eq", path);
      cy.get("main h1").first().should("be.visible");
    });
  });

  it("submits the contact form and redirects to Home", () => {
    // Stubbed, so the test doesn't write junk into MongoDB Atlas
    cy.intercept("POST", "**/api/contacts", {
      statusCode: 201,
      body: { message: "ok" },
    }).as("saveContact");

    cy.visit("/contact");
    cy.get("h1").should("contain.text", "start a conversation");
    cy.get("#firstName").type("Cypress");
    cy.get("#lastName").type("Tester");
    cy.get("#phone").type("4165551234");
    cy.get("#email").type("cypress@example.com");
    cy.get("#message").type("Automated E2E test message");
    cy.contains("button", "Send message").click();

    cy.wait("@saveContact").its("request.body").should((body) => {
      expect(body.firstname).to.eq("Cypress");
      expect(body.email).to.eq("cypress@example.com");
    });
    cy.location("pathname").should("eq", "/");
  });
});