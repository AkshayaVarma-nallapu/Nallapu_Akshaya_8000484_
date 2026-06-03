import java.sql.*;

public class JDBCInsertEx32 {
    public static void main(String[] args) {
        try {
            Connection con = DriverManager.getConnection(
                "jdbc:mysql://localhost:3306/studentdb",
                "root",
                "password");

            PreparedStatement ps =
                con.prepareStatement(
                "INSERT INTO students VALUES(1,'Akshaya')");

            ps.executeUpdate();

            System.out.println("Inserted");

            con.close();
        }
        catch(Exception e) {
            System.out.println(e);
        }
    }
}