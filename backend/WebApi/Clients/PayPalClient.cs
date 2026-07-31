using PayPalCheckoutSdk.Core;

namespace WebApi.Clients
{
    public class PayPalClient
    {
        public static PayPalHttpClient Client()
        {
            var env = new SandboxEnvironment(
                "CLIENT_ID",
                "CLIENT_SECRET"
            );

            return new PayPalHttpClient(env);
        }
    }
}
