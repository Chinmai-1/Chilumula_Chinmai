import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;

public class Task33 {
    public static void main(String[] args) {
        String url = "jdbc:mysql://localhost:3306/studentdb";
        String username = "root";
        String password = "chinmai";

        try {
            Connection con = DriverManager.getConnection( url, username, password);
            con.setAutoCommit(false);
            double amount = 1000;
            String debitQuery = "UPDATE accounts " + "SET balance = balance - ? " + "WHERE account_id = ?";
            PreparedStatement debit = con.prepareStatement(debitQuery);
            debit.setDouble(1, amount);
            debit.setInt(2, 1);
            debit.executeUpdate();
            String creditQuery = "UPDATE accounts " + "SET balance = balance + ? " + "WHERE account_id = ?";
            PreparedStatement credit = con.prepareStatement(creditQuery);

            credit.setDouble(1, amount);
            credit.setInt(2, 2);
            credit.executeUpdate();

            con.commit();
            System.out.println( "Transaction Successful");
            con.close();

        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}