export async function GET(){
    return Response.json({success: true, data: 'thank you'}, {status: 200})
}