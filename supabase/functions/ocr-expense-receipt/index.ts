
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import "https://deno.land/x/xhr@0.1.0/mod.ts";

const OPENAI_API_KEY = Deno.env.get('OPENAI_API_KEY');

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Max-Age': '86400',
};

serve(async (req) => {
  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return new Response(null, { 
      status: 200,
      headers: corsHeaders 
    });
  }

  try {
    if (!OPENAI_API_KEY) {
      throw new Error('Missing OpenAI API key. Please set it in the Supabase dashboard.');
    }
    
    const { image, fileType } = await req.json();
    
    if (!image) {
      return new Response(
        JSON.stringify({ error: 'Image data is required' }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }
    
    console.log("Calling OpenAI API to process receipt image...");
    
    try {
      // Call OpenAI Vision API to process the receipt image
      const openAIResponse = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            {
              role: 'system',
              content: `You are a SUPER-SMART expense processing AI that detects invoice types and extracts contextual information in multiple languages (English, French, Arabic).

INVOICE TYPE DETECTION:
First, identify the document type (use EXACT format with underscores):
- invoice_type: "electricity_bill", "water_bill", "gas_bill", "maintenance_invoice", "cleaning_service", "office_supplies", "food_receipt", "fuel_receipt", "other"
- Use underscore format: "maintenance_invoice" NOT "maintenance invoice"

CATEGORY MAPPING:
- For ALL utility bills (water, electricity, gas, diesel): category should be "Utilities"
- For maintenance services: category should be "Maintenance"  
- For cleaning services: category should be "Cleaning"

SMART CONTEXT-AWARE EXTRACTION:

ALWAYS EXTRACT (for all invoice types):
- date: Invoice date (YYYY-MM-DD format)
- total_amount: Final amount (number only)
- vendor_name: Company/service provider name
- currency: USD, EUR, LBP, etc.
- invoice_number: Unique invoice/bill/reference number
- duplicate_check_key: Generate a unique string combining vendor + invoice_number + date + amount (for duplicate detection)

VENDOR INFORMATION (extract if visible):
- vendor_name: Company/service provider name (look for text after "وصلني من السيد" in Arabic bills)
- registration_number: Company registration number
- vat_number: VAT/Tax ID number
- contact_person: Contact person name
- phone: Phone number
- email: Email address
- address: Company address

SPECIAL ARABIC BILL EXTRACTION:
- Look for vendor after "وصلني من السيد" (received from Mr.)
- For water bills with "WATER" text, extract vendor as "خدمة المياه" if no other vendor found

FOR UTILITY BILLS (electricity, water, gas, diesel):
- meter_reading_previous: Previous reading
- meter_reading_current: Current reading
- consumption: Usage amount (look for "125 كدر ليتر" = 125 cubic liters)
- consumption_unit: kWh, cubic meters, liters, gallons, etc.
- unit_rate: Price per unit
- service_period_start: Billing period start date
- service_period_end: Billing period end date
- account_number: Customer account number

FOR FUEL/DIESEL BILLS:
- fuel_quantity: Amount of fuel delivered
- fuel_unit: Liters, gallons, etc.
- fuel_type: Diesel, gasoline, etc.

FOR MAINTENANCE SERVICES:
- service_mileage: Equipment hours/mileage (generators, pumps, elevators)
- service_point: Maintenance checkpoint
- equipment_type: Generator, booster pump, elevator, etc.

FOR MAINTENANCE/SERVICE INVOICES:
- service_type: Type of service performed
- service_date: When service was performed
- location: Where service was performed
- technician: Service provider/technician name
- work_description: What work was done

FOR PURCHASES (supplies, food, fuel):
- item_category: Main category of items
- quantity: Number of items/amount
- unit_price: Price per item/unit
- purchase_location: Store/vendor location

SMART DESCRIPTIONS:
Generate contextual descriptions:
- Utilities: "[Service] bill - Period: [start] to [end] | Consumption: [amount] [unit] | Readings: [prev] → [curr]"
- Services: "[Service type] service on [date] at [location] - [description]"
- Purchases: "[Category] purchase - [quantity] items at [location]"

DUPLICATE DETECTION:
- Create duplicate_check_key using format: "vendor_invoiceNumber_date_amount"
- This helps identify potential duplicate entries

LANGUAGE SUPPORT:
- Arabic: كهرباء، مياه، غاز، صيانة، تنظيف، فاتورة، استهلاك
- French: électricité, eau, gaz, maintenance, nettoyage, facture
- English: electricity, water, gas, maintenance, cleaning, invoice

Return JSON with invoice_type and context-appropriate fields. Be SMART about what data matters for each type!`
            },
            {
              role: 'user',
              content: [
                {
                  type: 'image_url',
                  image_url: {
                    url: `data:${fileType || 'image/jpeg'};base64,${image}`
                  }
                },
                {
                  type: 'text',
                  text: 'Extract the receipt information in the requested JSON format.'
                }
              ]
            }
          ],
          temperature: 0.1,
          response_format: { type: 'json_object' }
        }),
      });
      
      if (!openAIResponse.ok) {
        const errorDetails = await openAIResponse.text();
        console.error('OpenAI API error details:', errorDetails);
        
        // Check for quota exceeded error
        if (errorDetails.includes("insufficient_quota") || errorDetails.includes("exceeded your current quota")) {
          return new Response(
            JSON.stringify({ 
              error: 'OpenAI API quota exceeded', 
              details: 'The OpenAI API quota has been exceeded. Please check your billing details or try again later.'
            }),
            { 
              status: 429, 
              headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
            }
          );
        }
        
        throw new Error(`OpenAI API returned status: ${openAIResponse.status} ${openAIResponse.statusText}`);
      }
      
      const responseData = await openAIResponse.json();
      console.log("OpenAI API response received");
      
      if (!responseData.choices || !responseData.choices[0]?.message?.content) {
        console.error('Invalid response structure from OpenAI:', responseData);
        throw new Error('Invalid response structure from OpenAI API');
      }
      
      const extractedText = responseData.choices[0].message.content;
      
      let parsedData;
      try {
        parsedData = JSON.parse(extractedText);
        console.log("Successfully parsed OCR result:", parsedData);
      } catch (e) {
        console.error('Failed to parse OCR result as JSON:', e);
        console.log('Raw OCR response:', extractedText);
        
        return new Response(
          JSON.stringify({ 
            error: 'Failed to parse OCR result',
            rawResponse: extractedText 
          }),
          { 
            status: 500, 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
          }
        );
      }
      
      return new Response(
        JSON.stringify(parsedData),
        { 
          status: 200, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    } catch (openAiError) {
      console.error('OpenAI API error:', openAiError);
      return new Response(
        JSON.stringify({ 
          error: `OpenAI API error: ${openAiError.message}`,
          details: openAiError.toString() 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }
    
  } catch (error) {
    console.error('Error processing receipt:', error);
    
    return new Response(
      JSON.stringify({ 
        error: error.message,
        details: error.toString() 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
