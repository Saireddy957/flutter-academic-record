const task3 = {
  name: "2. Image Widget",
  code: `import 'package:flutter/material.dart';

void main() {
  runApp(MaterialApp(
    home: Scaffold(
      appBar: AppBar(title: Text("Image Widget Example")),
      body: Center(
        child: Image.network(
          'https://flutter.dev/images/flutter-logo-sharing.png',
          width: 150,
          height: 150,
          fit: BoxFit.contain,
        ),
      ),
    ),
  ));
}`,
  output: "images/week3/image_widget.png",
};

export default task3;