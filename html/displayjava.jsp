<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<title>User Details</title>
</head>
<body>

<h2>Data Stored Successfully!</h2>

<p><b>Name:</b> <%= request.getAttribute("name") %></p>
<p><b>Age:</b> <%= request.getAttribute("age") %></p>
<p><b>Mobile No:</b> <%= request.getAttribute("mobile") %></p>

</body>
</html>
