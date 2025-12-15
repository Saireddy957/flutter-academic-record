const task4 = {
  name: "3. Container Widget",
  code: `import 'package:flutter/material.dart';

void main() {
  runApp(MaterialApp(
    home: Scaffold(
      appBar: AppBar(title: Text("Container Widget Example")),
      body: Center(
        child: Container(
          width: 200,
          height: 100,
          padding: EdgeInsets.all(16),
          margin: EdgeInsets.all(20),
          decoration: BoxDecoration(
            color: Colors.amber,
            borderRadius: BorderRadius.circular(15),
            boxShadow: [
              BoxShadow(
                color: Colors.grey,
                blurRadius: 5,
                offset: Offset(3, 3),
              ),
            ],
          ),
          child: Center(
            child: Text(
              "This is a Container",
              style: TextStyle(fontSize: 18, color: Colors.black),
            ),
          ),
        ),
      ),
    ),
  ));
}`,
  output: "images/week3/container_widget.png",
};

export default task4;