const task1 = {
  name: "1. Text Widget",
  code: `import 'package:flutter/material.dart';

void main() {
  runApp(MaterialApp(
    home: Scaffold(
      appBar: AppBar(title: Text("Text Widget Example")),
      body: Center(
        child: Text(
          "Hello, Flutter!",
          style: TextStyle(
            fontSize: 24,
            fontWeight: FontWeight.bold,
            color: Colors.blue,
          ),
        ),
      ),
    ),
  ));
}`,
  output: "images/week3/text_widget.png",
};

export default task1;
