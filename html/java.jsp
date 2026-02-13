<%@ page import="java.sql.*" %>
<%
    String name = request.getParameter("name");
    String age = request.getParameter("age");
    String mobile = request.getParameter("mobile");

    Connection con = null;
    PreparedStatement pstmt = null;

    try {
        Class.forName("com.mysql.cj.jdbc.Driver");
        con = DriverManager.getConnection(
            "jdbc:mysql://localhost:3306/pbl", "root", "your_password");

        String sql = "INSERT INTO users(name, age, mobile) VALUES (?, ?, ?)";
        pstmt = con.prepareStatement(sql);

        pstmt.setString(1, name);
        pstmt.setInt(2, Integer.parseInt(age));
        pstmt.setString(3, mobile);

        pstmt.executeUpdate();

        // Forward to display.jsp
        request.setAttribute("name", name);
        request.setAttribute("age", age);
        request.setAttribute("mobile", mobile);

        RequestDispatcher rd = request.getRequestDispatcher("display.jsp");
        rd.forward(request, response);

    } catch (Exception e) {
        out.println("Error: " + e);
    }
%>
