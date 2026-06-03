import java.io.*;
import java.net.*;

public class Task35
 {

    public static void main(String[] args) {

        new Thread(() -> {
            try {

                ServerSocket serverSocket = new ServerSocket(5000);
                System.out.println("Server Started...");
                Socket serverSide =serverSocket.accept();
                BufferedReader in =new BufferedReader( new InputStreamReader( serverSide.getInputStream()));
                PrintWriter out = new PrintWriter(serverSide.getOutputStream(),true);
                String message =in.readLine();
                System.out.println("Client: " + message);
                out.println( "Hello Client");
                serverSide.close();
                serverSocket.close();

            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();

        try {

            Thread.sleep(1000);
            Socket clientSocket = new Socket( "localhost",5000);
            BufferedReader in =new BufferedReader( new InputStreamReader( clientSocket.getInputStream()));
            PrintWriter out = new PrintWriter( clientSocket.getOutputStream(),true);
            out.println("Hello Server");
            System.out.println("Server: "+ in.readLine());
            clientSocket.close();

        } catch (Exception e) {

            e.printStackTrace();
        }
    }
}