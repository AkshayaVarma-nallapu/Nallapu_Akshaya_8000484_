import java.sql.*;

public class TransactionEx33 {
    public static void main(String[] args) {
        try {
            Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/studentdb",
                "root",
                "password");

            con.setAutoCommit(false);

            System.out.println("Debit");
            System.out.println("Credit");

            con.commit();

            System.out.println("Transaction Successful");

            con.close();
        }
        catch(Exception e) {
            System.out.println(e);
        }
    }
}