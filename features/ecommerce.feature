Feature: Ecommerce app testing
Scenario: Purchasing a product
    Given Login application with "standard_user" and "secret_sauce"
    When user select a  "Sauce Labs Bolt T-Shirt" and added to the cart
    Then  Verify the product "Sauce Labs Bolt T-Shirt" is in cart
    When Enter the user details "Muhammad","ishaq","56776" and proceed with checkout
    Then verify the order placed

Scenario:checking negative scenarios
    Given Login application with "standard_user" and "secret_sauce"
    When user select a  "Sauce Labs Bolt T-Shirt" and added to the cart
    Then  Verify the product "Sauce Labs Bolt T-Shirt" is in cart
    When Enter the user details "Muhammad","ishaq","56776" and proceed with checkout
    Then verify the order placed