Feature: Ecommerce app testing

    @positive
    Scenario: Purchasing a product
        Given Login application with "<username>" and "<password>"
        When user select a  "<product>" and added to the cart
        Then  Verify the product "<product>" is in cart
        When Enter the user details "<firstname>","<lastname>","<postalcode>" and proceed with checkout
        Then verify the order placed

        Examples:
            | username      | password     | product                 | firtsname | lastname  | postalcode |
            | standard_user | secret_sauce | Sauce Labs Bolt T-Shirt | Muhammad  | ishaq     | 56776      |
            | standard_user | secret_sauce | Sauce Labs Backpack     | ishaq     | kuruniyan | 676504     |
            | standard_user | secret_sauce | Sauce Labs Bike Light   | Rahul     | suresh    | 678934     |
            | standard_user | secret_sauce | Sauce Labs Onesie       | jhon      | doe       | 678345     |

    @negative
    Scenario:checking negative scenarios
        Given Login application with wrongpassword "<username>" and "<wrong_password>"
        When user select a  login button
        Then verify error message
        
  Examples:
            | username      | wrong_password |
            | standard_user | wrongpassword  |
            | standard_user | sdf  |